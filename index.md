---
layout: splash
title: "Digital technology is used every day to create a more just and peaceful world."
excerpt: "How do we ensure we are using digital technology in ways that support, and do not undermine, the development solutions we care about?"
header:
  overlay_color: "#14365d"
  overlay_filter: "0"
  overlay_image: /assets/images/hero_visual_v4.png

  actions:
    - label: "Let's get started"
      url: "#technologies"
feature_row:
  - title: "Principles for Digital Development"
    excerpt: "Nine living guidelines for integrating best practice into technology-enabled programs."
    url: /principles-for-digital-development/
    btn_label: "Browse by principle"
    btn_class: "btn--primary"
  - title: "Sustainable Development Goals"
    excerpt: "See which technologies connect to each of the 17 goals of the 2030 Agenda."
    url: /sustainable-development-goals/
    btn_label: "Browse by goal"
    btn_class: "btn--primary"
---

The resources below explain how specific technologies are used in civic space, the risks and
opportunities if you decide to use them, and the broader technology trends in the Democracy, Human
Rights and Governance (DRG) space.

<h2 id="technologies" class="archive__subtitle">Technologies &amp; trends</h2>

{% assign techs = site.technologies | sort: "title" %}
{% include technology-rows.html items=techs %}

Explore the technologies above, or narrow them down by principle or goal: every Principle for
Digital Development and Sustainable Development Goal has its own page listing the technologies
tagged with it.

You can also read more about [digital development in the time of COVID-19](/covid-19/).

{% include feature_row type="center" %}

{% include video id="hCoePIqLo1E" provider="youtube" %}
