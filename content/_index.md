---
title: ''
summary: ''
type: landing

sections:
  - block: resume-biography-3
    content:
      username: me
      text: ''
      headings:
        about: 'About me'
        education: 'Education'
        interests: 'Research Interests'
    design:
      background:
        gradient_mesh:
          enable: false
      name:
        size: md
      avatar:
        size: small
        shape: rounded

  - block: markdown
    id: research
    content:
      title: Research
      text: |
        My research focuses on birational geometry
        over non-algebraically closed fields,
        particularly real closed fields.

        I am interested in rationality problems
        for algebraic surfaces, Cremona groups,
        and equivariant birational geometry.
    design:
      columns: '1'

  - block: collection
    id: papers
    content:
      title: Recent Publications
      count: 5
      filters:
        folders:
          - publications
    design:
      view: citation

  - block: collection
    id: talks
    content:
      title: Recent Talks
      count: 5
      filters:
        folders:
          - events
    design:
      view: compact
---
