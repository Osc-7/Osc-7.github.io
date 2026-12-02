---
layout: home
author_profile: false
---

<div class="hero" id="about">
  <div class="hero__card">
    <img class="hero__avatar" src="{{ '/images/avatar.jpg' | relative_url }}" alt="{{ site.author.name }}" width="200" height="200" decoding="async" />
    <h1 class="hero__name">Yuxuan Liu<span class="hero__name-cn">刘宇轩</span></h1>
    <nav class="hero__actions" aria-label="Quick links">
      <a href="{{ '/files/CV_Yuxuan_Liu.pdf' | relative_url }}" title="CV" aria-label="CV"><i class="ai ai-cv" aria-hidden="true"></i></a>
      <a href="https://github.com/osc-7" title="GitHub" aria-label="GitHub"><i class="fab fa-github" aria-hidden="true"></i></a>
      <a href="mailto:liuyx2005@sjtu.edu.cn" title="Email" aria-label="Email"><i class="fas fa-envelope" aria-hidden="true"></i></a>
      <a href="https://scholar.google.com/citations?user=jb3aUrMAAAAJ" title="Google Scholar" aria-label="Google Scholar"><i class="ai ai-google-scholar" aria-hidden="true"></i></a>
      <a href="{{ '/music/' | relative_url }}" title="Music" aria-label="Music"><i class="fas fa-music" aria-hidden="true"></i></a>
    </nav>
  </div>
  <div class="hero__body">
    <p class="hero__tagline">Hi, I'm Yuxuan Liu, an undergraduate in the John Hopcroft Honors Class at SJTU. I'm currently an undergraduate researcher at <a href="https://sjtu-deng-lab.github.io/">DENG Lab</a>, working with <a href="https://thudzj.github.io/">Prof. Zhijie Deng</a> on efficient generative AI and ML systems.</p>
    <p class="hero__focus">Currently focusing on autoregressive diffusion models and video world models.</p>
    <p class="hero__bio">I also make music — check out <a href="{{ '/music/' | relative_url }}">Osc7's music</a>.</p>

    <div class="hero-news">
      <h2 class="hero-news__title">News</h2>
      <ul class="hero-news__list">
        <li class="hero-news__item">
          <span class="hero-news__when">2026/10</span>
          <span>Preprint: <a href="https://sjtu-deng-lab.github.io/WaveForcing/">Wave Forcing</a>, towards speed-of-light streaming video generation.</span>
        </li>
        <li class="hero-news__item">
          <span class="hero-news__when">2026/09</span>
          <span><a href="https://sjtu-deng-lab.github.io/mbd-lms/">Multi-Block Diffusion Language Models</a> accepted to EMNLP 2026 Main as an oral presentation.</span>
        </li>
      </ul>
    </div>
  </div>
</div>

<section class="content-section" id="publications">
  <h2 class="content-section__title">Publications</h2>
  <div class="site-card-list">
    {% for post in site.publications reversed %} {% include archive-single.html %} {% endfor %}
  </div>
</section>

<section class="content-section" id="projects">
  <h2 class="content-section__title">Projects</h2>
  <div class="site-card-list">
    {% assign sorted_portfolio = site.portfolio | sort: "date" | reverse %} {% for post in sorted_portfolio %} {% include archive-single.html %} {% endfor %}
  </div>
</section>

<section class="content-section" id="experience">
  <h2 class="content-section__title">Experience</h2>
  <ul class="experience-list">
    <li class="experience-line"><span class="experience-line__when">2024 – Present</span><span>Undergraduate, John Hopcroft Honors Class, Zhiyuan College, Shanghai Jiao Tong University</span></li>
  </ul>
</section>
