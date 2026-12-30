---
title: Speed and Cost of Inference
summary: Training happens once, but a model is run every time someone asks. Learn where the time and memory go and what makes the same model several times cheaper to serve.
practice: 75
objectives:
  - Describe the two phases of generating a reply and the delays a user feels
  - Estimate the memory that a model's weights and cache require
  - Explain how batching, caching, quantisation and speculative decoding change speed and cost
  - Compare a hosted service with your own server using stated assumptions
terms:
  - { term: Inference, definition: "Using a trained model to produce output." }
  - { term: Prefill, definition: "The first phase of a request, in which the whole input is processed before any new token appears." }
  - { term: KV cache, definition: "Stored keys and values of earlier tokens, kept so that they need not be computed again." }
  - { term: Time to first token, definition: "The delay between sending a request and receiving the first piece of the reply." }
  - { term: Throughput, definition: "The number of tokens or requests a system completes per second across all users." }
  - { term: Continuous batching, definition: "Serving many requests together, letting new ones join and finished ones leave at every step." }
  - { term: Speculative decoding, definition: "Letting a small model draft several tokens that the large model then checks in one pass." }
sources: [orca-2022, kwon-2023, leviathan-2023, llama3-2024, ainslie-2023, jm-slp3]
quiz:
  - q: Which delay grows mainly with the length of the input?
    options:
      - The time between one output token and the next
      - The time to first token
      - The time taken to close the connection
      - The time to load the tokenizer
    answer: 1
    why: The whole input has to be processed before the first new token can be produced, so long prompts delay the first token.
  - q: Why is a KV cache kept?
    options:
      - To store the training data
      - To avoid recomputing the keys and values of earlier tokens at every step
      - To remember users between conversations
      - To make the model smaller on disk
    answer: 1
    why: Each new token attends to all earlier ones. Keeping their keys and values turns repeated work into a memory look-up.
  - q: Doubling the number of tokens in a conversation does what to its cache size?
    options:
      - Leaves it unchanged
      - Roughly doubles it
      - Halves it
      - Squares the number of layers
    answer: 1
    why: The cache holds a fixed amount per token for every layer, so it grows in proportion to the length.
  - q: In continuous batching, what happens when one request finishes early?
    options:
      - The whole batch stops
      - Its slot stays empty until all are done
      - The request is computed twice
      - A waiting request takes its place at the next step
    answer: 3
    why: Scheduling is done at every step, so capacity is not held by replies that have already ended.
  - q: What does speculative decoding change about the output?
    options:
      - It makes the output shorter
      - It replaces the large model with the small one
      - With the standard checking rule, nothing about its distribution, only how fast it is produced
      - It removes the need for sampling
    answer: 2
    why: The large model checks every drafted token and rejects the ones it would not have produced, with a correction rule that keeps its own distribution.
  - q: A team serves very few requests a day. Which option is usually cheapest?
    options:
      - Paying a hosted service per token
      - Buying a cluster
      - Renting a graphics processor all month
      - Training its own model
    answer: 0
    why: A rented or bought processor costs money whether it is busy or idle. At low volume, paying per use is normally far cheaper.
  - q: A provider reports a large speed gain for its serving software. What should you do before relying on it?
    options:
      - Double your batch size
      - Assume it applies to every workload
      - Measure with your own model, request lengths and traffic
      - Ignore latency altogether
    answer: 2
    why: Gains depend heavily on prompt and reply lengths, hardware and load. A figure from one workload may not transfer to another.
---

Training a model happens once. **Inference**, using it, happens every time someone asks a question, for as long as the service runs. For most organisations that build on language models, this is where the money goes and where the waiting comes from. The good news is that much of both can be reduced without touching the quality of the answers.

```diagram
type: flow
caption: The life of one request. The first two stages are waiting; the last two are reading.
steps:
  - { label: "Queue", detail: "Wait for a free slot" }
  - { label: "Prefill", detail: "Process the whole prompt" }
  - { label: "Decode", detail: "Produce one token at a time" }
  - { label: "Stream", detail: "Send each token as it appears" }
```

## Two phases

A reply is produced in two phases with different characters. In **prefill**, every token of the input is processed together, which suits processors built for parallel arithmetic. In the decode phase, tokens come out one at a time, and each step must read the model's weights and the stored state from memory again before it can produce the next. Decoding is often limited by how fast memory can be read, not by how fast numbers can be multiplied.

A user feels two delays. The first is the **time to first token**, which grows with the length of the prompt and with any queue, and also includes the journey across the network and back, which can be large on a mobile connection. The second is the gap between tokens, which sets how fast the reply appears to type itself.

| Measure | What it tells you | Mostly set by |
|---|---|---|
| Time to first token | How long before anything appears | Queue and prompt length |
| Time per output token | How fast the reply arrives | Model size and hardware |
| Total time | When the answer is complete | Both, and the reply length |
| Throughput | How many users can be served | Batching and memory |

As an illustration with invented figures, a first token after 0.6 seconds followed by 40 tokens a second gives a 150 token reply in a little over four seconds. Streaming lets the member start reading after less than one.

## The cache

Chapter 4 showed that each token attends to all the tokens before it, using their keys and values. These do not change once computed, so a serving system stores them in the **KV cache** and computes only the new token at each step. The price is memory:

$$
\begin{gathered}
\text{bytes} = 2 \times \text{layers} \times \text{KV heads} \\
{} \times \, \text{head size} \times \text{tokens} \\
{} \times \, \text{bytes per number}
\end{gathered}
$$

The 8 billion parameter Llama 3 model has 32 layers, and its 32 attention heads share 8 sets of keys and values, each 128 numbers wide, the grouped-query arrangement of chapter 4.

```python
def cache_gib(layers, kv_heads, head_size, tokens, bytes_per_number=2):
    numbers = 2 * layers * kv_heads * head_size * tokens     # 2: keys and values
    return numbers * bytes_per_number / 2**30

for kv_heads in [8, 32]:
    print(f"{kv_heads:2} key-value heads: {cache_gib(32, kv_heads, 128, 8192):.1f} GiB")
```

```text
 8 key-value heads: 1.0 GiB
32 key-value heads: 4.0 GiB
```

One conversation of 8,192 tokens occupies about a gigabyte. Sharing keys and values among heads cuts that to a quarter of what separate ones would need. The cache is kept for every conversation being served, so fifty such conversations at once need about fifty gigabytes, several times the roughly sixteen gigabytes of the model's own weights at 16 bits. Context length is therefore not only a matter of tokens billed: it decides how many people one machine can serve.

## Where the memory goes

A serving machine has to hold the weights once and a cache for each conversation, with some more for working space. For the 8 billion parameter model above, with every conversation at 8,192 tokens, the arithmetic is roughly this.

| Precision of weights | Weights | Cache, 10 conversations | Cache, 50 conversations |
|---|---|---|---|
| 16 bits | 16 GB | 11 GB | 54 GB |
| 8 bits | 8 GB | 11 GB | 54 GB |
| 4 bits | 4 GB | 11 GB | 54 GB |

With fifty long conversations the cache dwarfs the weights, and shrinking the weights helps less than it seems. The cache can also be stored at lower precision, but shorter conversations are the simpler saving: trimming old turns, as in chapter 8, halves the cache when it halves the length. These figures leave out working space, so leave a margin.

## Batching

A processor working on one reply is mostly idle. Serving many replies together, a **batch**, uses it far better, because the weights are read once for all of them. The simplest method, static batching, gathers some requests, runs them until the longest is finished and only then starts the next group. Replies differ greatly in length, so finished ones leave empty slots behind.

**Continuous batching** decides again at every step. The idea, which the authors of the Orca system called iteration-level scheduling in 2022, is that a finished request leaves at once and a waiting one takes its place.

```python
lengths = [5, 30, 8, 6, 25, 4, 7, 5]        # tokens each waiting reply needs

def static(lengths, size):
    return sum(max(lengths[i:i + size]) for i in range(0, len(lengths), size))

def continuous(lengths, size):
    waiting, running, steps = list(lengths), [], 0
    while waiting or running:
        while waiting and len(running) < size:
            running.append(waiting.pop(0))              # join as soon as there is room
        running = [left - 1 for left in running if left > 1]
        steps += 1
    return steps

for name, run in [("static", static), ("continuous", continuous)]:
    steps = run(lengths, 4)
    print(f"{name:10} {steps} steps, {sum(lengths) / (steps * 4):.0%} of slots used")
```

```text
static     55 steps, 41% of slots used
continuous 30 steps, 75% of slots used
```

The same work finishes in little more than half the steps. Larger batches raise throughput but can lengthen the gap between tokens for each user, so a service chooses a limit that keeps the delay acceptable.

## Managing the cache

How long a reply will be is not known in advance, and reserving room for the longest possible one wastes most of it. In 2023 Woosuk Kwon and colleagues proposed **PagedAttention**, which stores the cache in small blocks that need not sit next to each other, much as an operating system manages memory in pages. Blocks holding the same beginning, such as a shared system prompt, can be used by several requests. Their system, vLLM, is now widely used to serve open-weight models.

> [!CASE] Software as a multiplier
> When the Orca authors tested their scheduler on a model of GPT-3's size, they reported up to 36.9 times the throughput of an earlier engine, NVIDIA's FasterTransformer, at the same latency. A year later the authors of vLLM reported two to four times the throughput of the best earlier systems, Orca's approach included, with larger gains for longer sequences and bigger models.
>
> These are results from particular workloads and particular versions, and they should not be multiplied together or assumed to hold for yours. The lesson is that the same model on the same hardware can differ several-fold in cost according to the software that serves it.

The same reuse explains the advice of chapter 8 to put stable text first. If every request begins with the same instructions and documents, a system that keeps their cache skips that part of prefill, and many hosted services charge less for it.

## Load and waiting

Requests do not arrive evenly. As a machine gets busier, the queue grows much faster than the load. A simplified model, one server with random arrivals and service times, shows the shape: the average time in the system is the service time divided by the share of time the server is idle.

```python
def average_time(service_seconds, busy_share):
    return service_seconds / (1 - busy_share)

for busy in [0.5, 0.8, 0.95]:
    print(f"{busy:.0%} busy: {average_time(2.0, busy):.0f} s")
```

```text
50% busy: 4 s
80% busy: 10 s
95% busy: 40 s
```

A two second reply becomes forty seconds of waiting when the server is busy 95 per cent of the time. Real serving systems batch requests and behave better than this, but the shape remains, so plan spare capacity for the busiest hour. Report delays as percentiles, such as the time within which 95 of 100 requests finish, since an average hides the slow ones that people remember.

## Smaller numbers, smaller models

**Quantisation**, met in chapter 10, helps serving as much as training. Storing weights in 8 or 4 bits shrinks the memory they need and, since decoding is often limited by memory reads, usually speeds it up. Some quality is lost, often little, but it varies by task and by method, so measure it on your own test set, including your weakest language.

The other large saving is using a smaller model. A small model that passes your tests is cheaper in every way: less memory, shorter delays, lower bills. Distillation and fine-tuning are ways to get one there.

Some systems use both, with a **router** that sends routine questions to a small model and hard ones to a large one. The router is itself a component that can be wrong: a hard question sent to the small model gets a confident poor answer. Test the whole arrangement on the same cases as each model alone, and count how often the router chooses badly.

## Speculative decoding

Because decoding spends most of its time reading memory, checking several tokens at once costs little more than producing one. **Speculative decoding** exploits this. A small draft model proposes a few tokens; the large model processes them all in a single pass and accepts them up to the first one it disagrees with, which it replaces. A correction rule ensures the results follow the same probabilities as the large model alone. In 2023 Yaniv Leviathan and colleagues reported replies two to three times faster on a large translation and summarisation model, with no change to the outputs.

How much it helps depends on how often drafts are accepted. If each drafted token is accepted with probability a, and k are drafted, one pass yields on average 1 + a + a² + … + aᵏ tokens, assuming the acceptances are independent.

```python
def tokens_per_pass(accept, drafted):
    return (1 - accept ** (drafted + 1)) / (1 - accept)

print("accept  draft 1  draft 4  draft 8")
for accept in [0.5, 0.8, 0.95]:
    print(f"{accept:6}" + "".join(f"{tokens_per_pass(accept, k):9.2f}" for k in (1, 4, 8)))
```

```text
accept  draft 1  draft 4  draft 8
   0.5     1.50     1.94     2.00
   0.8     1.80     3.36     4.33
  0.95     1.95     4.52     7.40
```

When drafts are often wrong, drafting more gains almost nothing. The draft model also takes time and memory of its own, so the net speed-up is smaller than these figures.

## What it costs

A hosted model is billed by the token, usually with a higher price for output than for input. Count everything that is sent and returned: instructions, documents, history and tool descriptions on the way in, and on the way out the reply and, with many providers, the hidden reasoning of chapter 8. A short question can cost many times what its length suggests. Running your own means paying for hardware by the hour, busy or not, and for someone to keep it working. The program below compares them for the cooperative. The prices are round numbers chosen for the exercise, not quotations; real prices vary widely and change often.

```python
members, questions_each = 500, 4 * 52 / 12          # 4 questions a week each
input_tokens, output_tokens = 1500, 150              # per question
price_in, price_out = 0.50, 2.00                     # assumed, dollars per million tokens

questions = members * questions_each
hosted = questions * (input_tokens * price_in + output_tokens * price_out) / 1e6
own_server = 1.50 * 24 * 365 / 12                    # assumed, $1.50 an hour, always on
print(f"{questions:,.0f} questions a month")
print(f"hosted model: ${hosted:,.2f}   own graphics processor: ${own_server:,.0f}")
print(f"break-even near {own_server / hosted * questions:,.0f} questions a month")
```

```text
8,667 questions a month
hosted model: $9.10   own graphics processor: $1,095
break-even near 1,042,857 questions a month
```

At this volume the hosted service is more than a hundred times cheaper, and it stays cheaper until about a million questions a month, if one processor could carry that load. Change one assumption and the answer can change, which is why the assumptions belong next to the result. Organisations still run their own for reasons that price does not capture: keeping data in a particular place, working without a reliable connection, controlling when the model changes or meeting a legal duty. Make that choice for the reason that actually applies, and write it down.

## Making it feel fast

Much of what a user experiences comes from design. Stream the reply. Keep prompts as short as the task allows and replies as short as the reader wants, with a firm limit on length. Answer what code can answer, a balance, an opening time, without calling a model at all. On a slow mobile connection, a short reply that arrives whole can beat a long one that trickles, and for messaging it is often acceptable to confirm receipt at once and answer a few seconds later.

> [!PRACTICE] Set a budget
> Write down the longest delay your users would accept, the number of requests you expect at the busiest hour and the most you can spend each month. Every choice in this chapter can then be judged against three numbers instead of a general wish for speed.

## Exercises

1. Estimate the cache for a model with 80 layers, 8 key-value heads of size 128 and a 32,000 token conversation at 2 bytes per number.
2. Run the batching program with sizes of 2 and 8. What happens to the share of slots used, and why?
3. Compute the tokens per pass for an acceptance of 0.6 and 4 drafted tokens. When would drafting not be worth its cost?
4. Redo the cost estimate with your own volume and current published prices, adding the cost of a person's time.
5. For a service you can use, measure the time to first token and tokens per second over ten requests of different lengths. Report the middle value and the slowest, not only the average.

## Summary

Generating a reply means processing the prompt, then producing tokens one at a time, with memory often the limit. The cache of keys and values grows with every token and every conversation, and decides how many people a machine can serve. Continuous batching and paged caches raise throughput several-fold, quantisation and smaller models cut memory and delay, and speculative decoding trades a small draft model for speed without changing the output's distribution. Hosted services are usually cheaper at low volume; running your own makes sense when volume is high or another requirement demands it.
