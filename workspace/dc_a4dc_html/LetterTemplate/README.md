
`Docker for a Site` Jaisocx &#8482; &#169;



# Jaisocx A4DC Letter Template

  >   ✨  Cover letter A4 electroniqu doc.

  >  🗓  **Updated**:  2026  Winter,  AD 2026.12.06 01:28.20.200_000 GMT_24h

  >  🗓  **Since**:  2025



## Aim Of The SetUp

  >  💡  easy thanks to new tech css variables.



### Interesting workarounds

```css
 1: /* @Jaisocx LetterTemplate/css/jaisocx_letter_template.css */
 2:
 3: @page { size: A4 portrait }
 4:
 5: @media print-for-screen {
 6:   html.letter_template.page.clean_start {
 7:     font-size: var(--letter_print--rem, 10px);
 8:   }
```



```css
 1: /* @Jaisocx LetterTemplate/css/jaisocx_letter_theme.css */
 2:
 3: .letter_template.page.clean_start {
 4:
 5:  --clean_start--rem:  14px;
 6:  --letter_print--rem: 10px;
```



### Borders for the dev mode

![./readme/readme_images/dev_mode_logo_image_borders.png](./readme/readme_images/dev_mode_logo_image_borders.png)

```css
70:  /** ------------------------------------------------
71:  *   Borders: dev mode for viewing logo images
72:  * --------------------------------------------------
73:  */
74:  --letter--border--width:                                0.4px;
75:  --letter--border:                                       var(--letter--border--width) solid magenta;
76:  --letter--address_column--border:                       var(--letter--border--width) solid red;
77:  --letter--address_logo--border:                         var(--letter--border--width) solid #3afe9a;
78:  --letter--address_logo_img--border:                     var(--letter--border--width) solid green;
```


---

Have a nice day, Jaisocx Inc. Software Architect Illia Polianskyi

