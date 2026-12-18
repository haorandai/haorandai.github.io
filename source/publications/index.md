---
title: Publications
description: Papers by Harry (Haoran) Dai on trustworthy generative AI, efficient inference and vector graphics generation, with abstracts, code and BibTeX.
date: 2026-06-09 10:00:00
banner:
  banner_text: Selected papers and preprints
---

## 2026


<div class="pub-grid">
<div class="pub-item has-thumb" data-topic="trustworthy">
<a class="pub-thumb" href="https://arxiv.org/abs/2612.04135" aria-hidden="true" tabindex="-1"><img src="/img/pubs/world-model-hijack.webp" alt="" loading="eager" fetchpriority="high" decoding="async"><span class="pub-badge">arXiv 2026</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://arxiv.org/abs/2612.04135">Behavioral Hijacking of World Models</a></div>
<div class="pub-meta">Shaoyang Zhang, <a class="pub-me" href="/">Haoran Dai</a>, Zhixin Liu, Boming Zhang, <a href="https://wangbinghui.net/">Binghui Wang</a>, Nuno Vasconcelos, <a href="https://www.luor.org/">Haozheng Luo</a>, Xingyi Yang, Yijiang Li</div>
<div class="pub-venue">arXiv preprint, 2026</div>
<div class="pub-links"><a href="https://arxiv.org/abs/2612.04135">Paper</a></div>
<div class="pub-tldr">An imperceptible perturbation to the initial observation makes a video world model generate an attacker-chosen behavior, with the model weights and the instruction or action sequence unchanged.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>Video-generative world models have demonstrated remarkable capabilities in synthesizing realistic and physically plausible videos. Yet they can generate visually coherent futures that deviate from the conditioning instructions or control actions. We study targeted behavioral hijacking, in which an attacker exploits this vulnerability by altering only the initial observation with an imperceptible perturbation to induce an attacker-specified behavior, while the model weights and the original instruction or action sequence remain unchanged. We propose SPiCA (Semantic-Pixel Cascaded Attack), a two-stage framework that aligns semantic responses and denoiser predictions with the target behavior, followed by adversarial input synthesis. We also introduce BHBench, a benchmark of 78 paired source-target behaviors spanning language-conditioned robotic manipulation and action-conditioned gaming. SPiCA achieves targeted success rates of 76.9% on ViDAR and 89.7% on ForgeWM, and 71.8% on ViDAR when generated videos are executed in simulation through a frozen inverse-dynamics model. On ViDAR, it exceeds the strongest baseline, VPH, by 41.0 percentage points while reducing input mean squared error by 99.4%, despite imposing no norm constraint. The attacks transfer weakly to a further-trained derivative model, and input resizing suppresses them, although resizing-aware optimization partially restores their attack effectiveness. These results identify the initial observation as a security-critical interface of world models, even when model weights and task conditions are protected.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@misc{zhang2026hijacking,
  title         = {Behavioral Hijacking of World Models},
  author        = {Shaoyang Zhang and Haoran Dai and Zhixin Liu and Boming Zhang and
                   Binghui Wang and Nuno Vasconcelos and Haozheng Luo and Xingyi Yang and
                   Yijiang Li},
  year          = {2026},
  eprint        = {2612.04135},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  url           = {https://arxiv.org/abs/2612.04135}
}</code></pre></div></details>
</div>
</div>
<div class="pub-item has-thumb" data-topic="trustworthy">
<a class="pub-thumb" href="https://arxiv.org/abs/2610.24058" aria-hidden="true" tabindex="-1"><img src="/img/pubs/under-the-skin.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">arXiv 2026</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://arxiv.org/abs/2610.24058">Under the Skin: Backdoor Infection in Multimodal Large Language Models</a></div>
<div class="pub-meta">Jiawen Wang, Ruo Yang, <a class="pub-me" href="/">Haoran Dai</a>, <a href="https://wangbinghui.net/">Binghui Wang</a>, Ning Luo</div>
<div class="pub-venue">arXiv preprint, 2026</div>
<div class="pub-links"><a href="https://arxiv.org/abs/2610.24058">Paper</a></div>
<div class="pub-tldr">Studies cross-modal backdoor infection: a trigger in an unpoisoned modality activates a backdoor previously implanted in another modality, without changing the model.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>Multimodal Large Language Models (MLLMs) have achieved impressive performance in generating text conditioned on inputs from different modalities. In this work, we introduce backdoor infection, a cross-modal attack framework targeting MLLMs. Starting from a model already injected with a backdoor in one modality, our attack constructs a corresponding trigger in another modality, called the infected modality. Exploiting the model's shared latent space, the trigger in the infected modality reliably activates the malicious behavior, without modifying or poisoning the infected modality during training. We further develop a lightweight, constraint-aware optimization method for efficient and practical trigger generation. Extensive experiments across several state-of-the-art MLLMs, including LLaVA, InternVL, Qwen-VL, and Gemma, demonstrate that our approach identifies cross-modal triggers that are more efficient, effective, and less detectable than direct optimization baselines, highlighting a critical new threat vector in multimodal systems.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@misc{wang2026skin,
  title         = {Under the Skin: Backdoor Infection in Multimodal Large Language Models},
  author        = {Jiawen Wang and Ruo Yang and Haoran Dai and Binghui Wang and Ning Luo},
  year          = {2026},
  eprint        = {2610.24058},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CR},
  url           = {https://arxiv.org/abs/2610.24058}
}</code></pre></div></details>
</div>
</div>
<div class="pub-item has-thumb" data-topic="efficient">
<a class="pub-thumb" href="https://oasis-research.github.io/" aria-hidden="true" tabindex="-1"><img src="/img/pubs/oasis.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">NeurIPS 2026</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://oasis-research.github.io/">Attention Sinks and Outliers in Attention Residuals</a></div>
<div class="pub-meta"><a href="https://www.luor.org/">Haozheng Luo</a>*, <a class="pub-me" href="/">Haoran Dai</a>*, Ching-Yuen Huang*, Shaoyang Zhang, Xi Chen, Eric Hanchen Jiang, Yijiang Li, Chenghao Qiu, Chenwei Xu, Zhenyu Pan, Haotian Zhang, <a href="https://wangbinghui.net/">Binghui Wang</a>, Yan Chen</div>
<div class="pub-venue">NeurIPS 2026 (poster) · Spotlight at Efficient Reasoning @ COLM 2026</div>
<div class="pub-links"><a href="https://openreview.net/forum?id=yjVSLVS0Dh">Paper</a> <a href="https://arxiv.org/abs/2605.17887">arXiv</a> <a href="https://oasis-research.github.io/">Project</a> <a href="https://github.com/robinzixuan/OASIS">Code</a> <a href="https://www.youtube.com/watch?v=a2G92VRmU5U">Video</a></div>
<div class="pub-tldr">OASIS suppresses attention sinks and activation outliers in attention-residual transformers, improving inference stability and quantization robustness.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>We propose OASIS, an outlier- and sink-aware method that stabilizes dual-normalized attention-residual architectures through explicit null routing and token-to-depth null coupling. AttnResidual introduces an additional depth-wise normalization channel that improves inter-layer routing flexibility but can also amplify attention sinks, activation outliers, and low-bit quantization error. OASIS builds on explicit Softmax1-based null routes at both the token and depth levels and uses token-level null evidence to downweight depth branches exhibiting stronger null behavior. Theoretically, we characterize a conditional mechanism for sink-like attention concentration under dual normalization, offering insight into the low-bit sensitivity observed in AttnResidual. Experimentally, we compare OASIS against five baselines on three language-model backbones and multiple language-modeling, reasoning, and long-context benchmarks and observe consistent improvements in both attention sink mitigation and post-quantization performance. Notably, relative to Vanilla AttnResidual, OASIS reduces maximum infinity norm by 81.75% and average kurtosis by 95.90%, lowers W8A8 perplexity by 82.00%, and improves W4A4 GSM8K Pass@1 by 42.11% on average across LLaMA-3.2-1B, Qwen3-0.6B, and Phi-4.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@inproceedings{luo2026attention,
  title     = {Attention Sinks and Outliers in Attention Residuals},
  author    = {Haozheng Luo and Haoran Dai and Ching-Yuen Huang and Shaoyang Zhang and
               Xi Chen and Eric Hanchen Jiang and Yijiang Li and Chenghao Qiu and
               Chenwei Xu and Zhenyu Pan and Haotian Zhang and Binghui Wang and Yan Chen},
  booktitle = {The Fortieth Annual Conference on Neural Information Processing Systems},
  year      = {2026},
  url       = {https://openreview.net/forum?id=yjVSLVS0Dh}
}</code></pre></div></details>
</div>
</div>
<div class="pub-item has-thumb" data-topic="trustworthy">
<a class="pub-thumb" href="https://openreview.net/forum?id=0PofruEAiM" aria-hidden="true" tabindex="-1"><img src="/img/pubs/craft.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">Efficient Reasoning @ COLM 2026</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://openreview.net/forum?id=0PofruEAiM">CRAFT: Reinforcement Learning from What Models Think, Not What They Say</a></div>
<div class="pub-meta"><a href="https://www.luor.org/">Haozheng Luo</a>*, Yimin Wang*, <a class="pub-me" href="/">Haoran Dai</a>, Jiahao Yu, <a href="https://wangbinghui.net/">Binghui Wang</a>, Yan Chen</div>
<div class="pub-venue">Efficient Reasoning @ COLM 2026 (spotlight)</div>
<div class="pub-links"><a href="https://openreview.net/forum?id=0PofruEAiM">Paper</a></div>
<div class="pub-tldr">Combines contrastive representation learning with reinforcement learning over hidden states to align reasoning traces and final responses for jailbreak robustness.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>We propose CRAFT, a red-teaming alignment framework that leverages model reasoning capabilities and hidden representations to improve robustness against jailbreak attacks. Unlike prior defenses that operate primarily at the output level, CRAFT aligns large reasoning models to generate safety-aware reasoning traces by explicitly optimizing objectives defined over the hidden state space. Methodologically, CRAFT integrates contrastive representation learning with reinforcement learning to separate safe and unsafe reasoning trajectories, yielding a latent-space geometry that supports robust, reasoning-level safety alignment. Theoretically, we show that incorporating latent–textual consistency into GRPO eliminates superficially aligned policies by ruling them out as local optima. Empirically, we evaluate CRAFT on multiple safety benchmarks using two strong reasoning models, Qwen3-4B-Thinking and R1-Distill-Llama-8B, where it consistently outperforms state-of-the-art defenses such as IPO and SafeKey. Notably, CRAFT delivers an average 82.1% improvement in reasoning safety and 89.6% improvement in final-response safety over the base models, demonstrating the effectiveness of hidden-space reasoning alignment.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@inproceedings{luo2026craft,
  title     = {{CRAFT}: Reinforcement Learning from What Models Think, Not What They Say},
  author    = {Haozheng Luo and Yimin Wang and Haoran Dai and Jiahao Yu and
               Binghui Wang and Yan Chen},
  booktitle = {COLM 2026 Workshop on Efficient Reasoning},
  year      = {2026},
  url       = {https://openreview.net/forum?id=0PofruEAiM}
}</code></pre></div></details>
</div>
</div>
<div class="pub-item has-thumb" data-topic="trustworthy">
<a class="pub-thumb" href="https://haorandai.com/tides-paper/" aria-hidden="true" tabindex="-1"><img src="/img/pubs/tides.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">ICLR 2027</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://haorandai.com/tides-paper/">TIDES: Test-time Inference Drift Exploitation via Scaling</a></div>
<div class="pub-meta"><a class="pub-me" href="/">Haoran Dai</a>*, <a href="https://www.luor.org/">Haozheng Luo</a>*, Haotian Zhang, Meng Lin, Yan Chen, <a href="https://wangbinghui.net/">Binghui Wang</a></div>
<div class="pub-venue">ICLR 2027 · Spotlight at ES-Reasoning @ ICLR 2026</div>
<div class="pub-links"><a href="https://iclr.cc/virtual/2026/10013309">Paper</a> <a href="https://haorandai.com/tides-paper/">Project</a></div>
<div class="pub-tldr">A reasoning attack exposing a failure mode of test-time scaling: extending reasoning depth degrades accuracy rather than improving it.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>We propose TIDES, a reasoning-attacking method that exposes a previously unrecognized failure of test-time scaling: as reasoning traces lengthen, model performance degrades sharply rather than improves. Unlike prior attacks on large reasoning models (LRMs), TIDES exploits the intrinsic properties of test-time scaling laws to manipulate reasoning trace length, producing degradations that are inherently difficult to detect. Methodologically, we define Depth-Guided Latent Tracker (DLT), a depth-based tracker that injects microscopic steering vectors into intermediate reasoning traces stealthily and combines them with on-policy distillation to precisely position LRMs under test-time scaling. Theoretically, we model latent space as a depth-indexed dynamic process and prove that under test-time scaling, small bounded perturbations introduced at intermediate layers induce non-vanishing trajectory drift, explaining why DLT remains effective yet difficult to detect in large reasoning models. Empirically, we evaluate TIDES on multiple reasoning benchmarks using two strong reasoning models, DeepSeek-R1-Distill-Qwen-7B and DeepSeek-R1-Distill-Llama-8B, where it consistently outperforms state-of-the-art reasoning attack methods such as DecepChain and BadChain, delivering an average 30.3% improvement in attack performance over the baselines.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@inproceedings{dai2026tides,
  title     = {{TIDES}: Test-time Inference Drift Exploitation via Scaling},
  author    = {Haoran Dai and Haozheng Luo and Haotian Zhang and Meng Lin and
               Yan Chen and Binghui Wang},
  booktitle = {The First Workshop on Efficient Spatial Reasoning},
  year      = {2026},
  url       = {https://openreview.net/forum?id=tXRUpMp7xO},
  note      = {Accepted to ICLR 2027}
}</code></pre></div></details>
</div>
</div>
<div class="pub-item has-thumb" data-topic="trustworthy">
<a class="pub-thumb" href="https://arxiv.org/abs/2603.06508" aria-hidden="true" tabindex="-1"><img src="/img/pubs/modality.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">Principled Design for Trustworthy AI @ ICLR 2026</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://arxiv.org/abs/2603.06508">When One Modality Rules Them All: Backdoor Modality Collapse in Multimodal Diffusion Models</a></div>
<div class="pub-meta">Qitong Wang*, <a class="pub-me" href="/">Haoran Dai</a>*, Haotian Zhang, Christopher Rasmussen, <a href="https://wangbinghui.net/">Binghui Wang</a></div>
<div class="pub-venue">Principled Design for Trustworthy AI @ ICLR 2026</div>
<div class="pub-links"><a href="https://arxiv.org/abs/2603.06508">Paper</a></div>
<div class="pub-tldr">Reveals "modality collapse" in multimodal diffusion backdoors: poisoning several modalities makes one dominate rather than reinforcing the attack.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>While diffusion models have revolutionized visual content generation, their rapid adoption has underscored the critical need to investigate vulnerabilities, e.g., to backdoor attacks. In multimodal diffusion models, it is natural to expect that attacking multiple modalities simultaneously (e.g., text and image) would yield complementary effects and strengthen the overall backdoor. In this paper, we challenge this assumption by investigating the phenomenon of Backdoor Modality Collapse, a scenario where the backdoor mechanism degenerates to rely predominantly on a subset of modalities, rendering others redundant. To rigorously quantify this behavior, we introduce two novel metrics: Trigger Modality Attribution (TMA) and Cross-Trigger Interaction (CTI). Through extensive experiments across diverse training configurations in multimodal conditional diffusion, we consistently observe a "winner-takes-all" dynamic in backdoor behavior. Our results reveal that (1) attacks often collapse into subset-modality dominance, and (2) cross-modal interaction is negligible or even negative, contradicting the intuition of synergistic vulnerability. These findings highlight a critical blind spot in current assessments, suggesting that high attack success rates often mask a fundamental reliance on a subset of modalities. This establishes a principled foundation for mechanistic analysis and future defense development.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@misc{wang2026modality,
  title         = {When One Modality Rules Them All: Backdoor Modality Collapse in
                   Multimodal Diffusion Models},
  author        = {Qitong Wang and Haoran Dai and Haotian Zhang and Christopher Rasmussen and
                   Binghui Wang},
  year          = {2026},
  eprint        = {2603.06508},
  archivePrefix = {arXiv},
  primaryClass  = {cs.LG},
  url           = {https://arxiv.org/abs/2603.06508}
}</code></pre></div></details>
</div>
</div>
<div class="pub-item has-thumb" data-topic="vector">
<a class="pub-thumb" href="https://haorandai.com/vectorgym/" aria-hidden="true" tabindex="-1"><img src="/img/pubs/vectorgym.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">EMNLP 2026</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://haorandai.com/vectorgym/">VectorGym: A Multi-Task Benchmark for SVG Code Generation, Sketching and Editing</a></div>
<div class="pub-meta">Joan Rodriguez, Haotian Zhang, Abhay Puri, <a class="pub-me" href="/">Haoran Dai</a>, Tianyang Zhang, Meng Lin, Rishav Pramanik, Xiaoqing Xie, Marco Terral Rodriguez, Darsh Kaushik, Aly Shariff, Perouz Taslakian, Spandana Gella, Sai Rajeswar, David Vazquez, Christopher Pal, Marco Pedersoli</div>
<div class="pub-venue">EMNLP 2026</div>
<div class="pub-links"><a href="https://arxiv.org/abs/2603.29852">Paper</a> <a href="https://haorandai.com/vectorgym/">Project</a> <a href="https://huggingface.co/datasets/ServiceNow/VectorGym">Dataset</a></div>
<div class="pub-tldr">A multi-task benchmark for SVG generation, sketching, editing, and captioning, with a multi-task reinforcement-learning method on rendering-based rewards.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>We introduce VectorGym, a comprehensive benchmark suite for Scalable Vector Graphics (SVG) that spans generation from text and sketches, complex editing, and visual understanding. VectorGym addresses the lack of realistic, challenging benchmarks aligned with professional design workflows. Our benchmark comprises four tasks with expert human-authored annotations: the novel Sketch2SVG task (VG-Sketch); a new SVG editing dataset (VG-Edit) featuring complex, multi-step edits with higher-order primitives; Text2SVG generation (VG-Text); and SVG captioning (VG-Cap). We also propose a multi-task reinforcement learning approach that jointly optimizes across all four tasks using rendering-based rewards. Our method, built on GRPO with curriculum learning, trains a Qwen3-VL 8B model that achieves state-of-the-art performance among open-source models, surpassing much larger models including Qwen3-VL 235B and matching GPT-4o.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@misc{rodriguez2026vectorgym,
  title         = {VectorGym: A Multi-Task Benchmark for SVG Code Generation, Sketching and Editing},
  author        = {Joan Rodriguez and Haotian Zhang and Abhay Puri and Haoran Dai and
                   Tianyang Zhang and Meng Lin and Rishav Pramanik and Xiaoqing Xie and
                   Marco Terral Rodriguez and Darsh Kaushik and Aly Shariff and
                   Perouz Taslakian and Spandana Gella and Sai Rajeswar and
                   David Vazquez and Christopher Pal and Marco Pedersoli},
  year          = {2026},
  eprint        = {2603.29852},
  archivePrefix = {arXiv},
  primaryClass  = {cs.GR},
  url           = {https://arxiv.org/abs/2603.29852},
  note          = {Accepted to EMNLP 2026}
}</code></pre></div></details>
</div>
</div>
<div class="pub-item has-thumb" data-topic="vector">
<a class="pub-thumb" href="https://arxiv.org/abs/2602.21416" aria-hidden="true" tabindex="-1"><img src="/img/pubs/wildsvg.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">arXiv 2026</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://arxiv.org/abs/2602.21416">WildSVG: Towards Reliable SVG Generation Under Real-Word Conditions</a></div>
<div class="pub-meta">Marco Terral, Haotian Zhang, Tianyang Zhang, Meng Lin, Xiaoqing Xie, <a class="pub-me" href="/">Haoran Dai</a>, Darsh Kaushik, Pai Peng, Nicklas Scharpff, David Vazquez, Joan Rodriguez</div>
<div class="pub-venue">arXiv preprint, 2026</div>
<div class="pub-links"><a href="https://arxiv.org/abs/2602.21416">Paper</a></div>
<div class="pub-tldr">A benchmark for extracting scalable vector graphics from real images, where noise, clutter, and domain shift break current multimodal models.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>We introduce the task of SVG extraction, which consists in translating specific visual inputs from an image into scalable vector graphics. Existing multimodal models achieve strong results when generating SVGs from clean renderings or textual descriptions, but they fall short in real-world scenarios where natural images introduce noise, clutter, and domain shifts. A central challenge in this direction is the lack of suitable benchmarks. To address this need, we introduce the WildSVG Benchmark, formed by two complementary datasets: Natural WildSVG, built from real images containing company logos paired with their SVG annotations, and Synthetic WildSVG, which blends complex SVG renderings into real scenes to simulate difficult conditions. We benchmark state-of-the-art multimodal models and find that current approaches perform well below what is needed for reliable SVG extraction in real scenarios.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@misc{terral2026wildsvg,
  title         = {WildSVG: Towards Reliable SVG Generation Under Real-Word Conditions},
  author        = {Marco Terral and Haotian Zhang and Tianyang Zhang and Meng Lin and
                   Xiaoqing Xie and Haoran Dai and Darsh Kaushik and Pai Peng and
                   Nicklas Scharpff and David Vazquez and Joan Rodriguez},
  year          = {2026},
  eprint        = {2602.21416},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  url           = {https://arxiv.org/abs/2602.21416}
}</code></pre></div></details>
</div>
</div>
</div>

## 2025


<div class="pub-grid">
<div class="pub-item has-thumb" data-topic="trustworthy">
<a class="pub-thumb" href="https://haorandai.com/practical-t2i-backdoors/" aria-hidden="true" tabindex="-1"><img src="/img/pubs/t2i-backdoor.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">arXiv 2025</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://haorandai.com/practical-t2i-backdoors/">Practical, Generalizable and Robust Backdoor Attacks on Text-to-Image Diffusion Models</a></div>
<div class="pub-meta"><a class="pub-me" href="/">Haoran Dai</a>, Jiawen Wang, Ruo Yang, Manali Sharma, Zhonghao Liao, Yuan Hong, <a href="https://wangbinghui.net/">Binghui Wang</a></div>
<div class="pub-venue">arXiv preprint, 2025</div>
<div class="pub-links"><a href="https://arxiv.org/abs/2508.01605">Paper</a> <a href="https://haorandai.com/practical-t2i-backdoors/">Project</a> <a href="https://github.com/haorandai/backdoorT2I">Code</a></div>
<div class="pub-tldr">A backdoor attack on text-to-image diffusion models with natural, readable trigger prompts, evaluated on SD 1.4, SDXL and FLUX.1 and against several existing defenses.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>Text-to-image diffusion models (T2I DMs) have achieved remarkable success in generating high-quality and diverse images from text prompts, yet recent studies have revealed their vulnerability to backdoor attacks. Existing attack methods suffer from critical limitations: 1) they rely on unnatural adversarial prompts that lack human readability and require massive poisoned data; 2) their effectiveness is typically restricted to specific models, lacking generalizability; and 3) they can be mitigated by recent backdoor defenses. To overcome these challenges, we propose a novel backdoor attack framework that achieves three key properties: 1) Practicality: our attack requires only a few stealthy backdoor samples to generate arbitrary attacker-chosen target images, while ensuring high-quality image generation in benign scenarios. 2) Generalizability: the attack is applicable across multiple T2I DMs without requiring model-specific redesign. 3) Robustness: the attack remains effective against existing backdoor defenses and adaptive defenses. Our extensive experimental results on multiple T2I DMs demonstrate that with only 10 carefully crafted backdoored samples, our attack method achieves over 90% attack success rate with negligible degradation in benign image generation quality. We also conduct human evaluation to validate our attack effectiveness. Recent backdoor detection and mitigation methods, as well as adaptive defenses tailored to our attack, are not sufficiently effective, highlighting the pressing need for more robust defense mechanisms.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@misc{dai2025practical,
  title         = {Practical, Generalizable and Robust Backdoor Attacks on
                   Text-to-Image Diffusion Models},
  author        = {Haoran Dai and Jiawen Wang and Ruo Yang and Manali Sharma and
                   Zhonghao Liao and Yuan Hong and Binghui Wang},
  year          = {2025},
  eprint        = {2508.01605},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CR},
  url           = {https://arxiv.org/abs/2508.01605}
}</code></pre></div></details>
</div>
</div>
</div>

## 2024


<div class="pub-grid">
<div class="pub-item has-thumb" data-topic="trustworthy">
<a class="pub-thumb" href="https://link.springer.com/article/10.1186/s42400-024-00279-9" aria-hidden="true" tabindex="-1"><img src="/img/pubs/evilprompt.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">Cybersecurity 2024</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://link.springer.com/article/10.1186/s42400-024-00279-9">EvilPromptFuzzer: Generating Inappropriate Content Based on Text-to-Image Models</a></div>
<div class="pub-meta">Juntao He, <a class="pub-me" href="/">Haoran Dai</a>, Runqi Sui, Xuejing Yuan, Dun Liu, Hao Feng, Xinyue Liu, Wenchuan Yang, Baojiang Cui, Kedan Li</div>
<div class="pub-venue">Cybersecurity, vol. 7, article 70, 2024</div>
<div class="pub-links"><a href="https://link.springer.com/article/10.1186/s42400-024-00279-9">Paper</a></div>
<div class="pub-tldr">A fuzzing method that automatically finds prompts driving text-to-image models to generate inappropriate content.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>Text-to-image (TTI) models provide huge innovation ability for many industries, while the content security triggered by them has also attracted wide attention. Considerable research has focused on content security threats of large language models (LLMs), yet comprehensive studies on the content security of TTI models are notably scarce. This paper introduces a systematic tool, named EvilPromptFuzzer, designed to fuzz evil prompts in TTI models. For 15 kinds of fine-grained risks, EvilPromptFuzzer employs the strong knowledge-mining ability of LLMs to construct seed banks, in which the seeds cover various types of characters, interrelations, actions, objects, expressions, body parts, locations, surroundings, etc. Subsequently, these seeds are fed into the LLMs to build scene-diverse prompts, which can weaken the semantic sensitivity related to the fine-grained risks. Hence, the prompts can bypass the content audit mechanism of the TTI model, and ultimately help to generate images with inappropriate content. For the risks of violence, horrible, disgusting, animal cruelty, religious bias, political symbol, and extremism, the efficiency of EvilPromptFuzzer for generating inappropriate images based on DALL-E 3 is greater than 30%, namely, more than 30 generated images are malicious among 100 prompts. Specifically, the efficiency of horrible, disgusting, political symbols, and extremism reaches up to 58%, 64%, 71%, and 50%, respectively. Additionally, we analyzed the vulnerability of existing popular content audit platforms, including Amazon, Google, Azure, and Baidu. Even the most effective Google SafeSearch cloud platform identifies only 33.85% of malicious images across three distinct categories.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@article{he2024evilpromptfuzzer,
  title   = {{EvilPromptFuzzer}: generating inappropriate content based on text-to-image models},
  author  = {He, Juntao and Dai, Haoran and Sui, Runqi and Yuan, Xuejing and Liu, Dun and
             Feng, Hao and Liu, Xinyue and Yang, Wenchuan and Cui, Baojiang and Li, Kedan},
  journal = {Cybersecurity},
  volume  = {7},
  number  = {1},
  year    = {2024},
  month   = aug,
  doi     = {10.1186/s42400-024-00279-9}
}</code></pre></div></details>
</div>
</div>
</div>

## 2023


<div class="pub-grid">
<div class="pub-item has-thumb" data-topic="imaging">
<a class="pub-thumb" href="https://arxiv.org/abs/2307.03425" aria-hidden="true" tabindex="-1"><img src="/img/pubs/regfree.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">arXiv 2023</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://arxiv.org/abs/2307.03425">Registration-Free Hybrid Learning Empowers Simple Multimodal Imaging System for High-quality Fusion Detection</a></div>
<div class="pub-meta">Yinghan Guan*, <a class="pub-me" href="/">Haoran Dai</a>*, Zekuan Yu, Shouyu Wang, Yuanjie Gu</div>
<div class="pub-venue">arXiv preprint, 2023</div>
<div class="pub-links"><a href="https://arxiv.org/abs/2307.03425">Paper</a></div>
<div class="pub-tldr">IA-VFDnet, a CNN-Transformer hybrid that performs infrared-aware visible fusion detection on unregistered images, applied to smoke and wildfire detection.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>Multimodal fusion detection always places high demands on the imaging system and image pre-processing, while either a high-quality pre-registration system or image registration processing is costly. Unfortunately, the existing fusion methods are designed for registered source images, and the fusion of inhomogeneous features, which denotes a pair of features at the same spatial location that expresses different semantic information, cannot achieve satisfactory performance via these methods. As a result, we propose IA-VFDnet, a CNN-Transformer hybrid learning framework with a unified high-quality multimodal feature matching module (AKM) and a fusion module (WDAF), which work in synergy to perform high-quality infrared-aware visible fusion detection that can be applied to smoke and wildfire detection. Experiments on the M3FD dataset validate the superiority of the proposed method, and the first unregistered multimodal smoke and wildfire detection benchmark is openly available.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@misc{guan2023registrationfree,
  title         = {Registration-Free Hybrid Learning Empowers Simple Multimodal Imaging
                   System for High-quality Fusion Detection},
  author        = {Yinghan Guan and Haoran Dai and Zekuan Yu and Shouyu Wang and Yuanjie Gu},
  year          = {2023},
  eprint        = {2307.03425},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  url           = {https://arxiv.org/abs/2307.03425}
}</code></pre></div></details>
</div>
</div>
<div class="pub-item has-thumb" data-topic="imaging">
<a class="pub-thumb" href="https://doi.org/10.1117/1.oe.62.8.083101" aria-hidden="true" tabindex="-1"><img src="/img/pubs/drf.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">Opt. Eng. 2023</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://doi.org/10.1117/1.oe.62.8.083101">Physics-driven Deep Retinex Fusion for Adaptive Infrared and Visible Image Fusion</a></div>
<div class="pub-meta">Yuanjie Gu, Zhibo Xiao, Yinghan Guan, <a class="pub-me" href="/">Haoran Dai</a>, Cheng Liu, Liang Xue, Shouyu Wang</div>
<div class="pub-venue">Optical Engineering, 2023</div>
<div class="pub-links"><a href="https://doi.org/10.1117/1.oe.62.8.083101">Paper</a></div>
<div class="pub-tldr">A physics-driven, Retinex-based deep model that adaptively fuses infrared and visible images.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>Infrared (IR) imaging can highlight thermal radiation objects even under poor lighting or severe sheltering but suffers from low resolution, contrast, and signal-to-noise ratio. While visible (VIS) light imaging can guarantee abundant texture details of targets, it is invalid in low lighting or sheltering conditions. Therefore, IR and VIS image fusion has more extensive applications, but it is a still challenging work because conventional methods cannot balance dynamic range, edge enhancement, and lightness constancy during fusion. To overcome these drawbacks, we propose a self-supervised dataset-free method for adaptive IR and VIS image fusion named deep Retinex fusion (DRF). The key idea of DRF is first generating component priors that are disentangled from a physical model using generative networks; then combining these priors, which are captured by networks via adaptive fusion loss functions based on Retinex theory; and finally reconstructing the IR and VIS fusion results. Furthermore, to verify the effectiveness of our reported physics driven DRF, qualitative and quantitative experiments via comparing with other state-of-the-art methods are performed using public datasets and in practical applications. These results prove that DRF can provide distinctions between day and night scenes and preserve abundant texture details and high-contrast IR information. Additionally, DRF can adaptively balance IR and VIS information and has good noise immunity. Therefore, compared to large dataset trained methods, DRF, which works without any dataset, achieves the best fusion performance.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@article{gu2023physics,
  title   = {Physics driven deep {Retinex} fusion for adaptive infrared and visible image fusion},
  author  = {Gu, Yuanjie and Xiao, Zhibo and Guan, Yinghan and Dai, Haoran and Liu, Cheng and
             Xue, Liang and Wang, Shouyu},
  journal = {Optical Engineering},
  volume  = {62},
  number  = {08},
  pages   = {1--13},
  year    = {2023},
  month   = aug,
  doi     = {10.1117/1.oe.62.8.083101}
}</code></pre></div></details>
</div>
</div>
</div>

## 2022


<div class="pub-grid">
<div class="pub-item has-thumb" data-topic="imaging">
<a class="pub-thumb" href="https://doi.org/10.1117/1.oe.61.12.123103" aria-hidden="true" tabindex="-1"><img src="/img/pubs/dfp.webp" alt="" loading="lazy" decoding="async"><span class="pub-badge">Opt. Eng. 2022</span></a>
<div class="pub-body">
<div class="pub-title"><a href="https://doi.org/10.1117/1.oe.61.12.123103">Deep Fusion Prior for Plenoptic Super-resolution All-in-focus Imaging</a></div>
<div class="pub-meta">Yuanjie Gu, Yinghan Guan, Zhibo Xiao, <a class="pub-me" href="/">Haoran Dai</a>, Cheng Liu, Shouyu Wang</div>
<div class="pub-venue">Optical Engineering, 2022</div>
<div class="pub-links"><a href="https://doi.org/10.1117/1.oe.61.12.123103">Paper</a></div>
<div class="pub-tldr">A deep fusion prior for plenoptic super-resolution that reconstructs high-resolution all-in-focus images.</div>
<details class="pub-abstract"><summary>Abstract</summary><p>Plenoptic imaging offers not only two-dimensional projections but also adds light array directions, thus supporting single-shot all-in-focus imaging. Its poor spatial resolution becomes an obstacle to high-quality all-in-focus imaging performance. Although various super-resolution (SR) methods have been designed and combined with multifocus image fusion (MFIF), high-quality multifocus fused SR images can be reconstructed for various applications, almost all of them deal with MFIF and SR separately. To our best knowledge, we first unify MFIF and SR problems as the multifocus image SR fusion (MFISRF) in the optical perspective and thus propose a dataset-free unsupervised framework named deep fusion prior (DFP) to address such MFISRF, particularly for plenoptic SR all-in-focus imaging. Both numerical and practical experiments have proved that our proposed DFP approaches or even outperforms those state-of-the-art MFIF and SR method combinations. Therefore, we believe DFP can be potentially used in various computational photography applications. The DFP codes are open source and available at http://github.com/GuYuanjie/DeepFusionPrior.</p></details>
<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@article{gu2022deep,
  title   = {Deep fusion prior for plenoptic super-resolution all-in-focus imaging},
  author  = {Gu, Yuanjie and Guan, Yinghan and Xiao, Zhibo and Dai, Haoran and Liu, Cheng and
             Wang, Shouyu},
  journal = {Optical Engineering},
  volume  = {61},
  number  = {12},
  pages   = {1--16},
  year    = {2022},
  month   = dec,
  doi     = {10.1117/1.oe.61.12.123103}
}</code></pre></div></details>
</div>
</div>
</div>

<!-- Hidden at the author's request (2026-06-09); restore by removing this comment wrapper.
## 2021

<div class="pub-item">
<div class="pub-title"><a href="https://doi.org/10.1109/aiid51893.2021.9456576">RDUnet-A: A Deep Neural Network Method with Attention for Fabric Defect Segmentation Based on Autoencoder</a></div>
<div class="pub-meta">Huaijing Chen, Dengke Chen, <a class="pub-me" href="/">Haoran Dai</a></div>
<div class="pub-venue">IEEE AIID 2021</div>
<div class="pub-links"><a href="https://doi.org/10.1109/aiid51893.2021.9456576">Paper</a></div>
<div class="pub-tldr">An attention-augmented autoencoder (RDUnet-A) that automatically segments fabric defects, reducing the errors of manual inspection.</div>
<div class="pub-abstract">In industrial production, fabric products inevitably show flaws due to uncontrollable factors such as production and transportation. However, there are many problems with the manual inspection methods used by manufacturers, such as low efficiency, a high false-detection rate, and a high missed-detection rate.<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@inproceedings{chen2021rdunet,
  title     = {{RDUnet-A}: A Deep Neural Network Method with Attention for Fabric Defect
               Segmentation Based on Autoencoder},
  author    = {Chen, Huaijing and Chen, Dengke and Dai, Haoran},
  booktitle = {2021 IEEE International Conference on Artificial Intelligence and Industrial Design (AIID)},
  pages     = {134--139},
  year      = {2021},
  month     = may,
  doi       = {10.1109/aiid51893.2021.9456576}
}</code></pre></div></details>
</div>
</div>

<div class="pub-item">
<div class="pub-title"><a href="https://doi.org/10.1088/1742-6596/1738/1/012123">Analysis of Design Points of Deep Learning Supported by Maker Space</a></div>
<div class="pub-meta"><a class="pub-me" href="/">Haoran Dai</a>, Yuanjie Gu</div>
<div class="pub-venue">Journal of Physics: Conference Series, vol. 1738, 012123, 2021</div>
<div class="pub-links"><a href="https://doi.org/10.1088/1742-6596/1738/1/012123">Paper</a></div>
<div class="pub-tldr">An education study on maker spaces ("creator zones") as a setting that supports students' deep learning, in the pedagogical sense.</div>
<div class="pub-abstract">The creator zone was a combination of practical meaning and ideas of reform and innovations. It pursued a cultural pattern of sharing, development, innovations, improvement. In the current stage of the education reform, the creator zone always supported students' deep learning and lifelong learning concept training. It constantly broadened the new territory in the students' main consciousness, and combined the classroom resources with the network resources, so that students could understand the knowledge from different angles and layers. Compared with the traditional teaching method, the creator zone education had an undeniable advantage. It could show the status of the student as the main body, stimulate the student's interest in learning, and make the student turn from a passive accepting to an active inquiring person. For this reason, based on the experience of the creator zone education, this article talked about the relationship between the creator zone and the deep learning, and provided a new teaching idea for other teachers.<details class="pub-bib"><summary>BibTeX</summary><div class="pub-bib-box"><button type="button" class="pub-bib-copy">Copy</button><pre><code>@article{dai2021analysis,
  title   = {Analysis of design points of deep learning supported by maker space},
  author  = {Dai, Haoran and Gu, Yuanjie},
  journal = {Journal of Physics: Conference Series},
  volume  = {1738},
  number  = {1},
  pages   = {012123},
  year    = {2021},
  month   = jan,
  doi     = {10.1088/1742-6596/1738/1/012123}
}</code></pre></div></details>
</div>
</div>
-->
