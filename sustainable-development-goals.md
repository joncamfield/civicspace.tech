---
title: "Sustainable Development Goals"
permalink: /sustainable-development-goals/
---

The 2030 Agenda for Sustainable Development, adopted by all United Nations Member States in 2015,
provides a shared blueprint for peace and prosperity for people and the planet. At its heart are the
17 Sustainable Development Goals (SDGs), an urgent call for action by all countries in a global
partnership.

Responsible and thoughtful use of digital technology can help contribute to realization of the SDGs.
Select a goal to see the technologies tagged with it.

{% assign items = site.sdgs | sort: "number" %}
{% include taxonomy-index.html items=items %}
