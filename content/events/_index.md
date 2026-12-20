---
title: Talks & Conferences
type: landing

sections:
  - block: markdown
    id: talks-heading
    content:
      title: ''
      text: |
        # Talks & Conferences

        ## Talks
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
        ## Organized Conferences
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
