---
title: 講演・研究集会
type: landing

sections:
  - block: markdown
    id: talks-heading
    content:
      title: ''
      text: |
        # 講演・研究集会

        ## 講演
    design:
      columns: '1'
      spacing:
        padding: ['3rem', '0', '0', '0']

  - block: collection
    id: talks-list
    content:
      title: ''
      count: 0
      sort_by: Date
      sort_ascending: false
      filters:
        folders:
          - talks
      archive:
        enable: false
    design:
      view: academic-event
      spacing:
        padding: ['0', '0', '2rem', '0']

  - block: markdown
    id: organized-heading
    content:
      title: ''
      text: |
        ## 研究集会の企画・運営
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']

  - block: collection
    id: organized-list
    content:
      title: ''
      count: 0
      sort_by: Date
      sort_ascending: false
      filters:
        folders:
          - organized-events
      archive:
        enable: false
    design:
      view: academic-event
      spacing:
        padding: ['0', '0', '3rem', '0']
---
