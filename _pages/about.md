---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

# About me

I am **Pengcheng Sun (孙鹏程)**, a Ph.D. student at the University of Science and Technology of China (USTC), advised by [Prof. Lan Zhang](https://cs.ustc.edu.cn/2020/0706/c23235a460088/page.htm). Previously, I received my B.E. degree from HEU in 2022 and interned at Huawei 2012 Laboratories.

My research focus on the security, trustworthiness, and applications of large language models and multi-agent systems. My work spans LLM privacy, controllable generation, and applied cryptography. I seek to answer: how to make model judgments and actions both reliable and understandable. I am also passionate about bridging foundational research and practical applications.

Please feel free to contact me if you would like to explore potential discussions or collaborations. 



# 🔥 News

- *2026.10*: &nbsp;🎉🎉 I am honored to receive the **National Scholarship** for Doctoral Students.
- *2026.09*: &nbsp;🎉🎉 One paper is accepted to **NeurIPS 2026**! 
  Permit: Permission-Aware Representation Intervention for Controlled Generation in Large Language Models (first author) 
- *2026.09*: &nbsp;🎉🎉 One paper is accepted to **IEEE TIFS**! 
  MRTracer: Toward Causally Faithful and Scalable Image Provenance Analysis (co-author) 
- *2026.08*: &nbsp;🎉🎉 One paper is accepted to **EMNLP 2026** Findings! 
  Activation-Space Anchored Access Control for Multi-Class Permission Reasoning in Large Language Models (co-first-author)
- *2026.04*: &nbsp;🎉🎉 One paper is accepted to **IEEE TKDE**! 
  ESA: Privacy-Preserving Data Sharing Framework with Efficient Fuzzy Search and Access Control (first author)
- *2026.01*: &nbsp;🎉🎉 One paper is accepted to **ICLR 2026**! 
  Untraceable DeepFakes via Traceable Fingerprint Elimination (co-author)
- *2025.03*: &nbsp;🎉🎉 One paper is accepted to **ICDE 2025**! 
  E3FS: Efficient, Secure, and Verifiable Fuzzy Search with Data Updates in Hybrid-Storage Blockchains (first author)
  
# 📝 Publications 



<div class='paper-box'><div class='paper-box-image'><div><img src='images/axxiv2609.png' alt="Illustration comparing normal and inflated token usage in LLM services" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

<p class="publication-meta">arXiv Sep 2026</p>

<h2 class="publication-title"><a href="https://arxiv.org/abs/2609.20370">The More It Says, the More You Pay: A Black-Box Audit of Provider-Side Token Inflation in LLM Services</a></h2>

<p class="publication-authors">Leilei Chen, Lan Zhang, Chen Tang, <strong>Pengcheng Sun</strong>, Jiewei Lai, Yixiao Huang, Zhaopeng Zhang, and Xinpeng Shen</p>

<p class="publication-description">We study how dishonest LLM providers can inflate output token counts and user costs while preserving task utility. The paper introduces a lightweight black-box audit that detects this behavior using a single probe, without requiring a trusted reference model or clean historical responses.</p>

<p class="publication-links"><a href="https://arxiv.org/abs/2609.20370">Paper</a></p>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/nips2026.png' alt="Overview of permission-aware representation intervention and controlled generation" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

<p class="publication-meta">NeurIPS 2026</p>

<h2 class="publication-title"><a href="https://openreview.net/pdf?id=MWLu2uQdN4">Permit: Permission-Aware Representation Intervention for Controlled Generation in Large Language Models</a></h2>

<p class="publication-authors"><strong>Pengcheng Sun</strong>，Lan Zhang, Zhaopeng Zhang, Jiewei Lai, and Chen Tang</p>

<p class="publication-description">We introduce a permission-aware representation intervention method that steers language model generation according to access permissions, helping responses respect different levels of information access.</p>

<p class="publication-links"><a href="https://openreview.net/pdf?id=MWLu2uQdN4">Paper</a></p>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/TIFS2026.png' alt="MRTracer image provenance analysis pipeline" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

<p class="publication-meta">IEEE TIFS</p>

<h2 class="publication-title"><a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&amp;arnumber=11740746">MRTracer: Toward Causally Faithful and Scalable Image Provenance Analysis</a></h2>

<p class="publication-authors">Jiewei Lai, Lan Zhang, Chen Tang, <strong>Pengcheng Sun</strong>, Yunhao Wang, and Hui Jin</p>

<p class="publication-description">MRTracer builds a scalable image-provenance graph by retrieving and verifying related images, selecting reliable provenance edges, and determining their direction. It then traces the directed graph to analyze image origins and relationships.</p>

<p class="publication-links"><a href="https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&amp;arnumber=11740746">Paper</a></p>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/EMNLP2026.png' alt="AAAC offline permission-anchor preparation and online activation steering" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

<p class="publication-meta">EMNLP 2026 Findings</p>

<h2 class="publication-title"><a href="https://aclanthology.org/2026.findings-emnlp.908/">Activation-Space Anchored Access Control for Multi-Class Permission Reasoning in Large Language Models</a></h2>

<p class="publication-authors">Zhaopeng Zhang*, <strong>Pengcheng Sun*</strong>, Lan Zhang, Chen Tang, Jiewei Lai, Xirong Zhuang, Yunhao Wang, Hui Jin, and Li Liu</p>

<p class="publication-description">We introduce AAAC, a training-free framework that builds permission-specific anchors in activation space and steers each query toward authorized anchors and away from unauthorized ones. This helps reduce permission violations and prompt-based attacks while maintaining competitive model utility.</p>

<p class="publication-links"><a href="https://aclanthology.org/2026.findings-emnlp.908/">Paper</a></p>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/arxiv052026.png' alt="Overview of CSGuard's forgery-resistant watermarking framework for diffusion models" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

<p class="publication-meta">arXiv May 2026</p>

<h2 class="publication-title"><a href="https://arxiv.org/abs/2605.01479">CSGuard: Toward Forgery-Resistant Watermarking in Diffusion Models via Compressed Sensing Constraint</a></h2>

<p class="publication-authors">Jiewei Lai, Lan Zhang, Chen Tang, <strong>Pengcheng Sun</strong>, Zhaopeng Zhang, Yunhao Wang, and Hui Jin</p>

<p class="publication-description">We introduce CSGuard, a watermarking framework that uses a compressed-sensing constraint to bind watermark embedding and verification to a secret matrix. It aims to prevent forged attribution of generated images while preserving image quality and reliable detection of legitimately watermarked content.</p>

<p class="publication-links"><a href="https://arxiv.org/abs/2605.01479">Paper</a></p>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/TKDE2026.png' alt="ESA privacy-preserving data sharing and fuzzy search framework" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

<p class="publication-meta">IEEE TKDE</p>

<h2 class="publication-title"><a href="https://ieeexplore.ieee.org/document/11479925">ESA: Privacy-Preserving Data Sharing Framework with Efficient Fuzzy Search and Access Control</a></h2>

<p class="publication-authors"><strong>Pengcheng Sun</strong>, Lan Zhang, Xinming Wang, Chen Tang, Yihan Wang, Zhonghao Hu, Yunhao Wang, and Hui Jin</p>

<p class="publication-description">We propose ESA, a privacy-preserving framework for encrypted data sharing that supports multi-keyword fuzzy search with arbitrary Boolean semantics and fine-grained access control. </p>

<p class="publication-links"><a href="https://ieeexplore.ieee.org/document/11479925">Paper</a></p>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/ICLR2026.png' alt="Overview of the DeepFake fingerprint elimination framework" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

<p class="publication-meta">ICLR 2026</p>

<h2 class="publication-title"><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/8e8399e5e7aed601c9f135f40be26564-Abstract-Conference.html">Untraceable DeepFakes via Traceable Fingerprint Elimination</a></h2>

<p class="publication-authors">Jiewei Lai, Lan Zhang, Chen Tang, <strong>Pengcheng Sun</strong>, Xinming Wang, and Yunhao Wang</p>

<p class="publication-description">This work studies the robustness of generative-image attribution and introduces a multiplicative attack framework designed to remove generator fingerprints from DeepFakes. Experiments show that the approach can challenge existing attribution methods, highlighting the need for more robust forensic defenses.</p>

<p class="publication-links"><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/8e8399e5e7aed601c9f135f40be26564-Abstract-Conference.html">Paper</a></p>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><img src='images/ICDE2025.png' alt="E3FS system model for data owners, hybrid-storage blockchain, and data users" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

<p class="publication-meta">ICDE 2025</p>

<h2 class="publication-title"><a href="https://ieeexplore.ieee.org/document/11113048">E3FS: Efficient, Secure, and Verifiable Fuzzy Search with Data Updates in Hybrid-Storage Blockchains</a></h2>

<p class="publication-authors"><strong>Pengcheng Sun</strong>, Lan Zhang, Jiandong Liu, Chen Tang, and Jialiang Wang</p>

<p class="publication-description">We propose E3FS, a scheme for efficient multi-keyword fuzzy search over dynamically updated datasets in hybrid-storage blockchains. It combines encrypted locality-sensitive hashing with Bloom filters and authenticated indexes to support secure search, result verification, and forward-private data updates.</p>

<p class="publication-links"><a href="https://ieeexplore.ieee.org/document/11113048">Paper</a></p>
</div>
</div>

# 🎖 Honors and Awards
- *2021.10* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2021.09* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 

# 📖 Educations
- *2019.06 - 2022.04 (now)*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2015.09 - 2019.06*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 

# 💬 Invited Talks
- *2021.06*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
- *2021.03*, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet.  \| [\[video\]](https://github.com/)

# 💻 Internships
- *2026.06 - 2026.09*, [Lorem](https://github.com/), China.