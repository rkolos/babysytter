---
title: 'Contact Us'
template: form
form:
    name: contact_form
    fields:
        - name: name
          label: Full Name
          type: text
          validate:
            required: true
        - name: email
          label: Email Address
          type: email
          validate:
            required: true
        - name: message
          label: How can we help?
          type: textarea
          validate:
            required: true
    buttons:
        - type: submit
          value: Send Message
          classes: btn btn--primary
    process:
        - email:
            subject: '[Bryanston Contact] {{ form.value.name|e }}'
            body: '{% include "forms/data.html.twig" %}'
        - save:
            fileprefix: contact-
            dateformat: Ymd-His-u
            extension: txt
            body: '{% include "forms/data.txt.twig" %}'
        - message: 'Thank you for your message. We will be in touch shortly.'
        - display: '/contact'
---
## Get in touch with our admissions team.
Please fill out the form below and we will direct your query to the appropriate department.
