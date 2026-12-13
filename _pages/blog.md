---
layout: archive
title: "Blog"
permalink: /blog/
author_profile: false
wide: true
---

{% if site.posts.size == 0 %}
<p class="empty-state">Nothing here yet.</p>
{% else %}
<ol class="blog-list">
  {% for post in site.posts %}
  <li class="blog-list__item">
    <time class="blog-list__when" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %-d, %Y" }}</time>
    <div>
      <h2 class="blog-list__title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2>
      {% if post.excerpt %}<div class="blog-list__excerpt">{{ post.excerpt }}</div>{% endif %}
    </div>
  </li>
  {% endfor %}
</ol>
{% endif %}
