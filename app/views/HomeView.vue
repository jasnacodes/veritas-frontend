<template>
<div class="site" :dir="dir" :lang="lang" id="top">
  <template v-if="splashOn">
    <div :class="`splash ${splashCls}`" aria-hidden="true">
      <div class="splash__curtain"></div>
      <div class="splash__stage">
        <div class="splash__logo" :ref="splashLogoRef">
          <svg class="logo splash__svg" viewBox="0 0 740 1100" role="img" aria-label="Veritas Polyclinic Dubai" dir="ltr" style="direction: ltr; unicode-bidi: isolate"><defs><mask id="vlogo-gap-splash"><rect width="740" height="1100" fill="#fff"></rect><rect x="0" y="390" width="740" height="315" fill="#000"></rect></mask></defs><path mask="url(#vlogo-gap-splash)" fill="currentColor" fill-rule="evenodd" d="M367 5 A295 545 0 1 1 366.99 5 Z M367 32 A246 518 0 1 0 367.01 32 Z"></path><text x="10" y="562" textLength="715" lengthAdjust="spacing" font-family="Marcellus, 'Times New Roman', serif" font-size="188" fill="currentColor">VERITAS</text><text x="90" y="675" textLength="560" lengthAdjust="spacing" font-family="Marcellus, 'Times New Roman', serif" font-size="100" fill="currentColor">POLYCLINIC</text><text x="275" y="770" textLength="185" lengthAdjust="spacing" font-family="Marcellus, 'Times New Roman', serif" font-size="64" fill="currentColor">DUBAI</text></svg>
          <span class="splash__line"></span>
        </div>
      </div>
    </div>
  </template>

  <!-- ============ HEADER ============ -->
  <header :class="`header ${headerCls}`">
    <div class="hdr-top">
      <div class="hdr-top__inner">
        <div class="hdr-top__brand"><span class="hdr-top__acc hdr-top__acc--en">We are accepting new patients</span><span class="hdr-top__acc hdr-top__acc--ar">نستقبل مرضى جددًا</span><button type="button" class="header__lang hdr-top__lang2" :lang="t.lang.switchLang" :aria-label="t.lang.switchAria" @click="toggleLang">{{t.lang.switchLabel}}</button><a class="hdr-top__circ" href="tel:+9714XXXXXXX" aria-label="Call the clinic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.5 9.4 8 7.6 9.7a12 12 0 0 0 6.7 6.7l1.7-1.8 4.5 2.2-.7 3.3c-.1.6-.7 1-1.3 1C9.8 21.1 2.9 14.2 3 5.5c0-.6.4-1.2 1-1.3z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></a><a class="hdr-top__circ" href="mailto:hello@domain" aria-label="Email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6" width="17" height="12.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m4 7 8 6.2L20 7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></a></div>
        <div class="hdr-top__group">
          <span class="hdr-top__item"><svg class="hdr-top__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 1.8 6.6 5 5.1 6.3a8.6 8.6 0 0 0 4.6 4.6l1.3-1.5 3.2 1.4-.5 2.6c-.1.5-.5.8-1 .8C7 14.2 1.8 9 1.8 3.3c0-.5.3-.9.8-1z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"></path></svg><span class="hdr-top__k">{{hd.clinicLbl}}</span> <a href="tel:+9714XXXXXXX" dir="ltr">[+971 4 XXX XXXX]</a></span>
          <span class="hdr-top__item"><svg class="hdr-top__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8a6.2 6.2 0 0 0-5.3 9.4L1.9 14l2.9-.8A6.2 6.2 0 1 0 8 1.8z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"></path></svg><span class="hdr-top__k">{{hd.waLbl}}</span> <a href="https://wa.me/9715XXXXXXXX" dir="ltr">[+971 5X XXX XXXX]</a></span>
        </div>
        <div class="hdr-top__group">
          <button type="button" class="header__lang hdr-top__lang" :lang="t.lang.switchLang" :aria-label="t.lang.switchAria" @click="toggleLang">{{t.lang.switchLabel}}</button>
          <span class="hdr-top__br" aria-hidden="true"></span>
          <a class="hdr-top__item hdr-top__mail" href="mailto:hello@domain" dir="ltr">[hello@domain]</a>
          <span class="hdr-top__item hdr-top__hours">{{hd.area}}<span class="hdr-top__sep">·</span>{{hd.hours}}</span>
        </div>
      </div>
    </div>
    <div class="header__inner">
      <button type="button" :class="`hdr-mtoggle ${hd.mCls}`" :aria-expanded="hd.mExp" aria-controls="hdr-mnav" :aria-label="hd.mLabel" @click="toggleM"><span class="hdr-mtoggle__icon" aria-hidden="true"><span></span><span></span><span></span></span><span class="hdr-mtoggle__txt">{{hd.mLabel}}</span></button>
      <a href="#top" :class="`header__logo ${introLogoCls}`" :ref="headerLogoRef" :aria-label="t.header.homeAria">
        <svg class="logo logo--brand" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 348.419 529.875" role="img" aria-label="Veritas Polyclinic Dubai" dir="ltr" style="direction:ltr"> <defs> <clipPath id="vlogo-c0"> <path clip-rule="nonzero" d="M 311 207 L 347.839844 207 L 347.839844 273 L 311 273 Z M 311 207 "></path> </clipPath> <clipPath id="vlogo-c1"> <path clip-rule="nonzero" d="M 37 0.378906 L 311 0.378906 L 311 190 L 37 190 Z M 37 0.378906 "></path> </clipPath> <clipPath id="vlogo-c2"> <path clip-rule="nonzero" d="M 37 340 L 311 340 L 311 529.371094 L 37 529.371094 Z M 37 340 "></path> </clipPath> </defs> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 137.246094 351.414062 L 132.816406 351.414062 L 132.816406 370.425781 L 137.246094 370.425781 C 140.066406 370.425781 142.269531 369.589844 143.851562 367.917969 C 145.4375 366.246094 146.230469 363.914062 146.230469 360.917969 C 146.230469 357.925781 145.4375 355.59375 143.851562 353.921875 C 142.269531 352.246094 140.066406 351.414062 137.246094 351.414062 M 130.832031 371.125 L 130.832031 350.710938 L 137.246094 350.710938 C 139.5 350.710938 141.464844 351.140625 143.136719 351.996094 C 144.8125 352.851562 146.113281 354.042969 147.046875 355.570312 C 147.980469 357.09375 148.445312 358.878906 148.445312 360.917969 C 148.445312 362.960938 147.980469 364.746094 147.046875 366.273438 C 146.113281 367.796875 144.8125 368.988281 143.136719 369.84375 C 141.464844 370.699219 139.5 371.125 137.246094 371.125 Z M 130.832031 371.125 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 154.277344 350.710938 L 156.261719 350.710938 L 156.261719 363.019531 C 156.261719 365.371094 156.839844 367.203125 157.996094 368.515625 C 159.152344 369.828125 160.78125 370.484375 162.882812 370.484375 C 164.203125 370.484375 165.355469 370.226562 166.339844 369.710938 C 167.320312 369.195312 168.078125 368.484375 168.613281 367.570312 C 169.148438 366.65625 169.394531 365.605469 169.355469 364.417969 L 168.859375 350.710938 L 170.84375 350.710938 L 170.347656 364.417969 C 170.269531 366.753906 169.574219 368.523438 168.261719 369.726562 C 166.949219 370.933594 165.078125 371.535156 162.648438 371.535156 C 160.023438 371.535156 157.972656 370.773438 156.496094 369.246094 C 155.015625 367.71875 154.277344 365.625 154.277344 362.960938 Z M 154.277344 350.710938 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 182.566406 360.863281 L 179.828125 360.863281 L 179.828125 370.425781 L 182.566406 370.425781 C 186.125 370.425781 187.902344 368.832031 187.902344 365.644531 C 187.902344 362.457031 186.125 360.863281 182.566406 360.863281 M 181.925781 351.414062 L 179.828125 351.414062 L 179.828125 360.160156 L 181.898438 360.160156 C 184.96875 360.160156 186.503906 358.703125 186.503906 355.785156 C 186.503906 352.871094 184.976562 351.414062 181.925781 351.414062 M 177.84375 371.125 L 177.84375 350.710938 L 181.898438 350.710938 C 183.996094 350.710938 185.628906 351.148438 186.796875 352.023438 C 187.960938 352.898438 188.546875 354.113281 188.546875 355.671875 C 188.546875 356.816406 188.203125 357.792969 187.523438 358.601562 C 186.84375 359.40625 185.890625 359.957031 184.664062 360.25 L 184.664062 360.421875 C 186.339844 360.636719 187.644531 361.214844 188.589844 362.160156 C 189.53125 363.101562 190.003906 364.292969 190.003906 365.730469 C 190.003906 367.421875 189.351562 368.746094 188.046875 369.695312 C 186.746094 370.652344 184.917969 371.125 182.566406 371.125 Z M 177.84375 371.125 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 200.851562 352.230469 L 198.140625 360.863281 L 204.292969 360.863281 L 201.027344 352.230469 Z M 192.804688 371.125 L 200.648438 350.710938 L 202.453125 350.710938 L 210.300781 371.125 L 208.171875 371.125 L 204.554688 361.5625 L 197.933594 361.5625 L 194.929688 371.125 Z M 192.804688 371.125 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 215.023438 350.710938 L 217.007812 350.710938 L 217.007812 371.125 L 215.023438 371.125 Z M 215.023438 350.710938 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 0 208.425781 L 6.699219 208.425781 L 31.085938 263.988281 L 31.621094 263.988281 L 52.078125 208.425781 L 58.777344 208.425781 L 30.371094 272.203125 L 28.40625 272.203125 Z M 0 208.425781 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 72.710938 270.953125 L 72.710938 208.425781 L 99.957031 208.425781 L 99.957031 212.800781 L 84.324219 210.746094 C 81.585938 210.390625 79.738281 210.210938 78.785156 210.210938 L 78.785156 237.457031 C 79.558594 237.457031 81.40625 237.367188 84.324219 237.1875 L 98.972656 236.296875 L 98.972656 240.40625 L 84.324219 239.511719 C 81.40625 239.332031 79.558594 239.242188 78.785156 239.242188 L 78.785156 269.167969 C 79.859375 269.167969 81.734375 268.988281 84.414062 268.632812 L 100.226562 266.578125 L 100.226562 270.953125 Z M 72.710938 270.953125 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 118.984375 208.425781 L 130.953125 208.425781 C 137.265625 208.425781 142.164062 209.75 145.648438 212.398438 C 149.128906 215.050781 150.871094 218.757812 150.871094 223.519531 C 150.871094 227.214844 149.785156 230.28125 147.613281 232.722656 C 145.4375 235.164062 142.296875 236.800781 138.1875 237.636719 L 138.1875 238.171875 C 142.117188 238.945312 145.335938 240.792969 147.835938 243.710938 C 150.335938 246.628906 152.210938 250.230469 153.464844 254.519531 C 154.59375 258.449219 155.710938 261.5 156.8125 263.671875 C 157.914062 265.847656 159.136719 267.414062 160.476562 268.363281 C 161.816406 269.316406 163.40625 270.003906 165.253906 270.417969 L 165.253906 270.953125 L 161.59375 270.953125 C 158.972656 270.953125 156.8125 270.476562 155.117188 269.523438 C 153.417969 268.574219 151.972656 266.964844 150.785156 264.703125 C 149.59375 262.4375 148.460938 259.3125 147.390625 255.324219 C 145.660156 249.1875 143.371094 244.839844 140.511719 242.28125 C 137.652344 239.722656 134.167969 238.4375 130.058594 238.4375 L 129.523438 238.4375 L 129.523438 236.832031 L 130.058594 236.832031 C 139.648438 236.832031 144.441406 232.425781 144.441406 223.609375 C 144.441406 214.917969 139.945312 210.570312 130.953125 210.570312 L 125.058594 210.570312 L 125.058594 270.953125 L 118.984375 270.953125 Z M 118.984375 208.425781 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 176.332031 208.425781 L 182.40625 208.425781 L 182.40625 270.953125 L 176.332031 270.953125 Z M 176.332031 208.425781 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 219.921875 270.953125 L 219.921875 210.210938 C 219.027344 210.210938 217.183594 210.390625 214.382812 210.746094 L 196.875 212.980469 L 196.875 208.425781 L 249.042969 208.425781 L 249.042969 212.980469 L 231.535156 210.746094 C 228.734375 210.390625 226.890625 210.210938 225.996094 210.210938 L 225.996094 270.953125 Z M 219.921875 270.953125 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 273.519531 213.070312 L 265.210938 239.511719 L 284.058594 239.511719 L 274.054688 213.070312 Z M 248.863281 270.953125 L 272.894531 208.425781 L 278.433594 208.425781 L 302.460938 270.953125 L 295.941406 270.953125 L 284.863281 241.65625 L 264.585938 241.65625 L 255.386719 270.953125 Z M 248.863281 270.953125 "></path> <g clip-path="url(#vlogo-c0)"> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 311.480469 268.988281 L 312.019531 263.628906 L 312.554688 263.628906 C 314.875 265.65625 317.496094 267.234375 320.414062 268.363281 C 323.332031 269.496094 326.222656 270.0625 329.078125 270.0625 C 333.128906 270.0625 336.40625 268.945312 338.90625 266.710938 C 341.40625 264.480469 342.65625 261.484375 342.65625 257.734375 C 342.65625 255.648438 342.195312 253.714844 341.273438 251.925781 C 340.347656 250.140625 338.832031 248.324219 336.71875 246.480469 C 334.601562 244.632812 331.699219 242.636719 328.007812 240.492188 C 325.445312 239.007812 323.003906 237.441406 320.683594 235.804688 C 318.359375 234.167969 316.453125 232.261719 314.964844 230.085938 C 313.476562 227.914062 312.734375 225.308594 312.734375 222.269531 C 312.734375 217.746094 314.371094 214.097656 317.644531 211.328125 C 320.921875 208.558594 325.238281 207.175781 330.597656 207.175781 C 332.980469 207.175781 335.542969 207.429688 338.28125 207.933594 C 341.019531 208.441406 343.132812 209.082031 344.625 209.855469 L 344.175781 214.855469 L 343.640625 214.855469 C 340.246094 211.164062 335.898438 209.320312 330.597656 209.320312 C 326.785156 209.320312 323.722656 210.285156 321.398438 212.222656 C 319.074219 214.15625 317.914062 216.761719 317.914062 220.039062 C 317.914062 222.480469 318.554688 224.578125 319.835938 226.335938 C 321.113281 228.09375 322.765625 229.671875 324.792969 231.070312 C 326.816406 232.46875 328.992188 233.824219 331.3125 235.132812 C 333.992188 236.683594 336.597656 238.320312 339.128906 240.046875 C 341.660156 241.777344 343.742188 243.84375 345.382812 246.253906 C 347.019531 248.667969 347.839844 251.691406 347.839844 255.320312 C 347.839844 258.660156 347.0625 261.589844 345.515625 264.121094 C 343.96875 266.652344 341.777344 268.632812 338.949219 270.0625 C 336.121094 271.492188 332.832031 272.203125 329.078125 272.203125 C 326.699219 272.203125 323.898438 271.90625 320.683594 271.3125 C 317.46875 270.71875 314.398438 269.941406 311.480469 268.988281 Z M 311.480469 268.988281 "></path> </g> <g clip-path="url(#vlogo-c1)"> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 37.101562 188.941406 C 49.082031 140.082031 61.519531 84.410156 93.492188 44.078125 C 111.414062 22.105469 136.871094 3.644531 165.675781 0.652344 C 192.03125 -1.527344 218.410156 9.453125 237.296875 27.601562 C 242.816406 32.5 248.601562 38.726562 253.203125 44.488281 C 263.84375 57.246094 272.296875 72.097656 279.570312 87 C 280.664062 89.339844 283.1875 95.105469 284.28125 97.492188 C 286.996094 104.007812 290.136719 112.222656 292.476562 118.886719 C 299.855469 140.382812 305.550781 167.144531 310.738281 188.980469 C 310.738281 188.980469 282.140625 189.355469 282.140625 189.355469 C 280.546875 174.851562 278.488281 160.546875 275.921875 146.246094 C 271.996094 125.3125 266.34375 104.1875 258.152344 84.492188 C 252.953125 72.714844 246.753906 61.105469 239.128906 50.734375 C 234.433594 44.285156 228.597656 37.785156 222.878906 32.28125 C 209.683594 19.695312 191.96875 10.902344 173.511719 10.800781 C 154.871094 10.496094 137.871094 20.71875 124.191406 32.511719 C 95.707031 57.792969 82.710938 95.554688 74.433594 132.046875 C 70.265625 150.9375 67.46875 170.113281 65.117188 189.394531 Z M 37.101562 188.941406 "></path> </g> <g clip-path="url(#vlogo-c2)"> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 37.101562 340.808594 C 49.082031 389.667969 61.519531 445.339844 93.492188 485.671875 C 111.414062 507.644531 136.871094 526.105469 165.675781 529.097656 C 192.03125 531.277344 218.410156 520.296875 237.296875 502.148438 C 242.816406 497.25 248.601562 491.023438 253.203125 485.261719 C 263.84375 472.507812 272.296875 457.652344 279.570312 442.75 C 280.664062 440.410156 283.1875 434.640625 284.28125 432.257812 C 286.996094 425.746094 290.136719 417.527344 292.476562 410.863281 C 299.855469 389.367188 305.550781 362.605469 310.738281 340.769531 C 310.738281 340.769531 282.140625 340.394531 282.140625 340.394531 C 280.546875 354.898438 278.488281 369.203125 275.921875 383.503906 C 271.996094 404.4375 266.34375 425.5625 258.152344 445.257812 C 252.953125 457.035156 246.753906 468.648438 239.128906 479.015625 C 234.433594 485.464844 228.597656 491.964844 222.878906 497.46875 C 209.683594 510.054688 191.96875 518.847656 173.511719 518.953125 C 154.871094 519.253906 137.871094 509.03125 124.191406 497.242188 C 95.707031 471.957031 82.710938 434.195312 74.433594 397.703125 C 70.265625 378.8125 67.46875 359.636719 65.117188 340.355469 Z M 37.101562 340.808594 "></path> </g> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 45.691406 294.527344 L 42.984375 294.527344 L 42.984375 310.777344 L 45.691406 310.777344 C 51.488281 310.777344 54.386719 308.070312 54.386719 302.652344 C 54.386719 297.234375 51.488281 294.527344 45.691406 294.527344 M 39.753906 326.648438 L 39.753906 293.386719 L 45.691406 293.386719 C 49.523438 293.386719 52.503906 294.203125 54.625 295.835938 C 56.746094 297.464844 57.808594 299.738281 57.808594 302.652344 C 57.808594 305.566406 56.746094 307.839844 54.625 309.472656 C 52.503906 311.105469 49.523438 311.917969 45.691406 311.917969 L 42.984375 311.917969 L 42.984375 326.648438 Z M 39.753906 326.648438 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 68.074219 310.019531 C 68.074219 313.25 68.644531 316.074219 69.785156 318.5 C 70.925781 320.925781 72.523438 322.808594 74.582031 324.15625 C 76.640625 325.503906 79.035156 326.175781 81.757812 326.175781 C 84.484375 326.175781 86.875 325.503906 88.933594 324.15625 C 90.992188 322.808594 92.59375 320.914062 93.734375 318.476562 C 94.875 316.035156 95.445312 313.21875 95.445312 310.019531 C 95.445312 306.820312 94.875 304.007812 93.734375 301.585938 C 92.59375 299.160156 90.992188 297.269531 88.933594 295.90625 C 86.875 294.542969 84.484375 293.859375 81.757812 293.859375 C 79.035156 293.859375 76.648438 294.535156 74.605469 295.882812 C 72.5625 297.226562 70.964844 299.113281 69.808594 301.535156 C 68.652344 303.960938 68.074219 306.789062 68.074219 310.019531 M 64.460938 310.019531 C 64.460938 307.578125 64.898438 305.304688 65.769531 303.199219 C 66.640625 301.09375 67.859375 299.253906 69.425781 297.6875 C 70.996094 296.117188 72.832031 294.898438 74.941406 294.027344 C 77.046875 293.15625 79.320312 292.722656 81.757812 292.722656 C 84.199219 292.722656 86.472656 293.15625 88.578125 294.027344 C 90.683594 294.898438 92.523438 296.117188 94.089844 297.6875 C 95.65625 299.253906 96.878906 301.09375 97.75 303.199219 C 98.621094 305.304688 99.054688 307.578125 99.054688 310.019531 C 99.054688 312.457031 98.621094 314.730469 97.75 316.835938 C 96.878906 318.941406 95.65625 320.78125 94.089844 322.347656 C 92.523438 323.917969 90.683594 325.136719 88.578125 326.007812 C 86.472656 326.878906 84.199219 327.3125 81.757812 327.3125 C 79.320312 327.3125 77.046875 326.878906 74.941406 326.007812 C 72.832031 325.136719 70.996094 323.917969 69.425781 322.347656 C 67.859375 320.78125 66.640625 318.941406 65.769531 316.835938 C 64.898438 314.730469 64.460938 312.457031 64.460938 310.019531 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 109.035156 293.386719 L 112.265625 293.386719 L 112.265625 325.699219 C 112.867188 325.699219 113.816406 325.605469 115.117188 325.414062 L 123.003906 324.226562 L 123.003906 326.648438 L 109.035156 326.648438 Z M 109.035156 293.386719 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 135.691406 326.648438 L 135.691406 312.582031 L 123.90625 293.386719 L 127.519531 293.386719 L 138.117188 310.777344 L 138.402344 310.777344 L 146.859375 293.386719 L 150.46875 293.386719 L 139.113281 311.917969 L 139.113281 326.648438 Z M 135.691406 326.648438 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 182.78125 322.5625 L 182.5 325.460938 C 181.609375 325.839844 180.535156 326.175781 179.265625 326.460938 C 178 326.742188 176.714844 326.957031 175.417969 327.101562 C 174.117188 327.242188 172.960938 327.316406 171.949219 327.316406 C 169.382812 327.316406 167.007812 326.878906 164.820312 326.007812 C 162.636719 325.136719 160.726562 323.925781 159.09375 322.371094 C 157.460938 320.820312 156.1875 318.992188 155.269531 316.886719 C 154.351562 314.777344 153.890625 312.488281 153.890625 310.019531 C 153.890625 307.546875 154.351562 305.257812 155.269531 303.152344 C 156.1875 301.042969 157.460938 299.214844 159.09375 297.664062 C 160.726562 296.113281 162.636719 294.898438 164.820312 294.027344 C 167.007812 293.15625 169.382812 292.722656 171.949219 292.722656 C 172.992188 292.722656 174.164062 292.800781 175.464844 292.957031 C 176.761719 293.117188 178.03125 293.332031 179.265625 293.601562 C 180.503906 293.871094 181.546875 294.179688 182.402344 294.527344 L 182.164062 297.1875 L 181.878906 297.1875 C 180.707031 296.113281 179.234375 295.285156 177.460938 294.71875 C 175.6875 294.148438 173.847656 293.863281 171.949219 293.863281 C 169.097656 293.863281 166.585938 294.535156 164.417969 295.882812 C 162.246094 297.226562 160.550781 299.113281 159.332031 301.535156 C 158.113281 303.960938 157.503906 306.785156 157.503906 310.019531 C 157.503906 313.28125 158.113281 316.117188 159.332031 318.523438 C 160.550781 320.929688 162.238281 322.808594 164.394531 324.15625 C 166.546875 325.5 169.066406 326.175781 171.949219 326.175781 C 174.101562 326.175781 176.105469 325.824219 177.960938 325.128906 C 179.8125 324.433594 181.324219 323.578125 182.5 322.5625 Z M 182.78125 322.5625 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 192.285156 293.386719 L 195.519531 293.386719 L 195.519531 325.699219 C 196.117188 325.699219 197.070312 325.605469 198.367188 325.414062 L 206.257812 324.226562 L 206.257812 326.648438 L 192.285156 326.648438 Z M 192.285156 293.386719 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 214.191406 293.386719 L 217.421875 293.386719 L 217.421875 326.648438 L 214.191406 326.648438 Z M 214.191406 293.386719 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 229.066406 326.648438 L 230.253906 292.722656 L 230.824219 292.722656 L 254.726562 321.613281 L 255.007812 321.613281 L 253.964844 293.386719 L 257.195312 293.386719 L 256.007812 327.3125 L 255.4375 327.3125 L 231.535156 298.421875 L 231.25 298.421875 L 232.296875 326.648438 Z M 229.066406 326.648438 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 268.835938 293.386719 L 272.070312 293.386719 L 272.070312 326.648438 L 268.835938 326.648438 Z M 268.835938 293.386719 "></path> <path fill-rule="nonzero" fill="#627676" fill-opacity="1" d="M 310.9375 322.5625 L 310.652344 325.460938 C 309.765625 325.839844 308.6875 326.175781 307.421875 326.460938 C 306.152344 326.742188 304.871094 326.957031 303.574219 327.101562 C 302.273438 327.242188 301.117188 327.316406 300.101562 327.316406 C 297.539062 327.316406 295.160156 326.878906 292.976562 326.007812 C 290.789062 325.136719 288.878906 323.925781 287.25 322.371094 C 285.617188 320.820312 284.34375 318.992188 283.425781 316.886719 C 282.507812 314.777344 282.046875 312.488281 282.046875 310.019531 C 282.046875 307.546875 282.507812 305.257812 283.425781 303.152344 C 284.34375 301.042969 285.617188 299.214844 287.25 297.664062 C 288.878906 296.113281 290.789062 294.898438 292.976562 294.027344 C 295.160156 293.15625 297.539062 292.722656 300.101562 292.722656 C 301.148438 292.722656 302.320312 292.800781 303.621094 292.957031 C 304.917969 293.117188 306.1875 293.332031 307.421875 293.601562 C 308.65625 293.871094 309.703125 294.179688 310.558594 294.527344 L 310.320312 297.1875 L 310.035156 297.1875 C 308.863281 296.113281 307.390625 295.285156 305.617188 294.71875 C 303.84375 294.148438 302.003906 293.863281 300.101562 293.863281 C 297.253906 293.863281 294.742188 294.535156 292.574219 295.882812 C 290.402344 297.226562 288.707031 299.113281 287.488281 301.535156 C 286.269531 303.960938 285.65625 306.785156 285.65625 310.019531 C 285.65625 313.28125 286.269531 316.117188 287.488281 318.523438 C 288.707031 320.929688 290.394531 322.808594 292.546875 324.15625 C 294.703125 325.5 297.222656 326.175781 300.101562 326.175781 C 302.257812 326.175781 304.261719 325.824219 306.113281 325.128906 C 307.96875 324.433594 309.480469 323.578125 310.652344 322.5625 Z M 310.9375 322.5625 "></path> </svg>
      </a>
      <nav class="hdr-nav" :aria-label="t.header.navAria">
        <ul class="hdr-nav__list">
          <li><a :href="hd.hHome" :class="`hdr-nav__link ${hd.cHome}`" @click="navHome">{{hd.home}}</a></li>
          <li :class="`hdr-nav__dd ${hd.ddCls}`"><a href="/our-treatments" :class="`hdr-nav__link ${hd.cTreat}`" aria-haspopup="true" :aria-expanded="hd.ddExp" aria-controls="hdr-mega" @click="toggleTreat">{{hd.treat}}</a><button type="button" class="hdr-nav__chevbtn" aria-haspopup="true" :aria-expanded="hd.ddExp" aria-controls="hdr-mega" :aria-label="hd.treat" @click="toggleTreat"><svg class="hdr-nav__chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4"></path></svg></button>
            <div class="hdr-mega" id="hdr-mega">
            <div class="hdr-mega__inner">
              <div class="hdr-mega__col">
                <a href="/advanced-implantology" :class="`hdr-mega__title ${hd.cImp}`" @click="pickTreat">{{hd.m.imp.t}}</a>
                <ul class="hdr-mega__list">
                  <template v-for="(mi, $index) in hd.impL"><li><a :href="mi.h" @click="pickTreat">{{mi.l}}</a></li></template>
                </ul>
              </div>
              <div class="hdr-mega__col">
                <a href="/aesthetic-dentistry" :class="`hdr-mega__title ${hd.cAes}`" @click="pickTreat">{{hd.m.aes.t}}</a>
                <ul class="hdr-mega__list">
                  <template v-for="(mi, $index) in hd.aesL"><li><a :href="mi.h" @click="pickTreat">{{mi.l}}</a></li></template>
                </ul>
              </div>
              <div class="hdr-mega__col">
                <a href="/medical-aesthetics" :class="`hdr-mega__title ${hd.cMed}`" @click="pickTreat">{{hd.m.med.t}}</a>
                <ul class="hdr-mega__list">
                  <template v-for="(mi, $index) in hd.medL"><li><a :href="mi.h" @click="pickTreat">{{mi.l}}</a></li></template>
                </ul>
              </div>
              <a href="/our-treatments" class="hdr-mega__all">{{hd.allTreat}} <span class="arrow" aria-hidden="true">→</span></a>
            </div>
          </div>
          </li>
          <li><a href="/our-doctors" :class="`hdr-nav__link ${hd.cDocs}`" @click="navDocs">{{hd.docs}}</a></li>
          <li><a :href="hd.hAbout" :class="`hdr-nav__link ${hd.cAbout}`" @click="navAbout">{{hd.about}}</a></li>
          <li><a :href="hd.hContact" :class="`hdr-nav__link ${hd.cContact}`" @click="navContact">{{hd.contact}}</a></li>
        </ul>
      </nav>
      <div class="header__actions">
        <a href="/our-doctors#od" class="hdr-cta">{{hd.book}}</a>
      </div>
    </div>
      <nav id="hdr-mnav" :class="`hdr-mnav ${hd.mCls}`" :aria-label="t.header.menuAria">
      <div class="hdr-mnav__clip">
        <ul class="hdr-mnav__list">
          <li><a :href="hd.hHome" :class="`hdr-mnav__link ${hd.cHome}`" @click="navHome">{{hd.home}}</a></li>
          <li :class="`hdr-mnav__grp ${hd.mTCls}`">
            <div class="hdr-mnav__row"><a href="/our-treatments" :class="`hdr-mnav__link ${hd.cTreat}`" @click="toggleMT">{{hd.treat}}</a><button type="button" class="hdr-mnav__plus" :aria-expanded="hd.mTExp" :aria-label="hd.treat" @click="toggleMT"><span aria-hidden="true"></span></button></div>
            <div class="hdr-mnav__sub"><div class="hdr-mnav__clip">
              <ul class="hdr-mnav__ul">
                  <li><a href="/our-treatments" class="hdr-mnav__link hdr-mnav__link--2 hdr-mnav__all">{{hd.allTreat}}</a></li>
                  <li :class="`hdr-mnav__grp ${hd.mImpCls}`">
                    <div class="hdr-mnav__row"><a href="/advanced-implantology" :class="`hdr-mnav__link hdr-mnav__link--2 ${hd.cImp}`" @click="pickTreat">{{hd.m.imp.t}}</a><button type="button" class="hdr-mnav__plus" :aria-expanded="hd.mImpExp" :aria-label="hd.m.imp.t" @click="toggleMImp"><span aria-hidden="true"></span></button></div>
                    <div class="hdr-mnav__sub"><div class="hdr-mnav__clip"><ul class="hdr-mnav__ul"><template v-for="(mi, $index) in hd.impL"><li><a :href="mi.h" class="hdr-mnav__link hdr-mnav__link--3" @click="pickTreat">{{mi.l}}</a></li></template></ul></div></div>
                  </li>
                  <li :class="`hdr-mnav__grp ${hd.mAesCls}`">
                    <div class="hdr-mnav__row"><a href="/aesthetic-dentistry" :class="`hdr-mnav__link hdr-mnav__link--2 ${hd.cAes}`" @click="pickTreat">{{hd.m.aes.t}}</a><button type="button" class="hdr-mnav__plus" :aria-expanded="hd.mAesExp" :aria-label="hd.m.aes.t" @click="toggleMAes"><span aria-hidden="true"></span></button></div>
                    <div class="hdr-mnav__sub"><div class="hdr-mnav__clip"><ul class="hdr-mnav__ul"><template v-for="(mi, $index) in hd.aesL"><li><a :href="mi.h" class="hdr-mnav__link hdr-mnav__link--3" @click="pickTreat">{{mi.l}}</a></li></template></ul></div></div>
                  </li>
                  <li :class="`hdr-mnav__grp ${hd.mMedCls}`">
                    <div class="hdr-mnav__row"><a href="/medical-aesthetics" :class="`hdr-mnav__link hdr-mnav__link--2 ${hd.cMed}`" @click="pickTreat">{{hd.m.med.t}}</a><button type="button" class="hdr-mnav__plus" :aria-expanded="hd.mMedExp" :aria-label="hd.m.med.t" @click="toggleMMed"><span aria-hidden="true"></span></button></div>
                    <div class="hdr-mnav__sub"><div class="hdr-mnav__clip"><ul class="hdr-mnav__ul"><template v-for="(mi, $index) in hd.medL"><li><a :href="mi.h" class="hdr-mnav__link hdr-mnav__link--3" @click="pickTreat">{{mi.l}}</a></li></template></ul></div></div>
                  </li>
              </ul>
            </div></div>
          </li>
          <li><a href="/our-doctors" :class="`hdr-mnav__link ${hd.cDocs}`" @click="navDocs">{{hd.docs}}</a></li>
          <li><a :href="hd.hAbout" :class="`hdr-mnav__link ${hd.cAbout}`" @click="navAbout">{{hd.about}}</a></li>
          <li><a :href="hd.hContact" :class="`hdr-mnav__link ${hd.cContact}`" @click="navContact">{{hd.contact}}</a></li>
        <li class="hdr-mnav__foot">
            <div class="hdr-mnav__contact">
              <a href="tel:+9714XXXXXXX" dir="ltr"><svg class="hdr-mnav__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 1.8 6.6 5 5.1 6.3a8.6 8.6 0 0 0 4.6 4.6l1.3-1.5 3.2 1.4-.5 2.6c-.1.5-.5.8-1 .8C7 14.2 1.8 9 1.8 3.3c0-.5.3-.9.8-1z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"></path></svg>[+971 4 XXX XXXX]</a>
              <a href="https://wa.me/9715XXXXXXXX" dir="ltr"><svg class="hdr-mnav__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8a6.2 6.2 0 0 0-5.3 9.4L1.9 14l2.9-.8A6.2 6.2 0 1 0 8 1.8z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"></path></svg>[+971 5X XXX XXXX]</a>
              <a href="mailto:hello@domain" dir="ltr"><svg class="hdr-mnav__ico" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.8" y="3.2" width="12.4" height="9.6" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"></rect><path d="m2.2 4 5.8 4.6L13.8 4" fill="none" stroke="currentColor" stroke-width="1.2"></path></svg>[hello@domain]</a>
              <span><svg class="hdr-mnav__ico" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.2"></circle><path d="M8 4.6V8l2.4 1.6" fill="none" stroke="currentColor" stroke-width="1.2"></path></svg>{{hd.area}} · {{hd.hours}}</span>
            </div>
            <button type="button" class="hdr-mnav__lang" :lang="t.lang.switchLang" :aria-label="t.lang.switchAria" @click="toggleLang">{{t.lang.switchLabel}}</button>
          </li>
        </ul>
      </div>
    </nav>
  </header>
  <button type="button" tabindex="-1" :aria-label="t.header.close" :class="`hdr-scrim ${hd.scrimCls}`" @click="closeTreat"></button>
  <button type="button" tabindex="-1" :aria-label="hd.bk.close" :class="`cdr-backdrop ${hd.bkCls}`" @click="closeBook"></button>
  <aside id="book-drawer" :class="`cdr ${hd.bkCls}`" role="dialog" aria-modal="true" aria-labelledby="bk-title">
    <div class="cdr__top">
      <h2 id="bk-title" class="cdr__title">{{hd.bk.title}}</h2>
      <button type="button" class="cdr__close" :aria-label="hd.bk.close" @click="closeBook"><span aria-hidden="true">×</span></button>
    </div>
    <template v-if="hd.bkForm">
      <p class="cdr__lede">{{hd.bk.lede}}</p>
      <form class="cdr__form" novalidate="" @submit="sendBook">
        <label class="cdr__field"><span class="cdr__label">{{hd.bk.name}}</span><input name="name" type="text" autocomplete="name" :placeholder="hd.bk.namePh"></label>
        <label class="cdr__field"><span class="cdr__label">{{hd.bk.email}}</span><input name="email" type="email" autocomplete="email" dir="ltr" placeholder="you@example.com"></label>
        <label class="cdr__field"><span class="cdr__label">{{hd.bk.phone}}</span><input name="mobile" type="tel" inputmode="tel" maxlength="16" autocomplete="tel" dir="ltr" placeholder="+971 5X XXX XXXX"></label>
        <label class="cdr__field"><span class="cdr__label">{{hd.bk.treat}}</span><select name="treatment"><option value="">{{hd.bk.treatPh}}</option><option>{{hd.bk.o1}}</option><option>{{hd.bk.o2}}</option><option>{{hd.bk.o3}}</option><option>{{hd.bk.o0}}</option></select></label>
        <label class="cdr__check"><input name="consent" type="checkbox"><span>{{hd.bk.consent}}</span></label>
        <template v-if="hd.bkErr"><p class="cdr__err" role="alert">{{hd.bk.err}}</p></template>
        <button type="submit" class="cdr__submit">{{hd.bk.submit}}<span aria-hidden="true">→</span></button>
      </form>
      <div class="cdr__foot"><a href="tel:+9714XXXXXXX" dir="ltr">[+971 4 XXX XXXX]</a><a href="https://wa.me/9715XXXXXXXX">WhatsApp</a></div>
    </template>
    <template v-if="hd.bkSent">
      <div class="cdr__done" role="status">
        <p class="cdr__doneTitle">{{hd.bk.doneTitle}}</p>
        <p class="cdr__lede">{{hd.bk.doneMsg}}</p>
        <button type="button" class="cdr__again" @click="resetBook">{{hd.bk.again}}</button>
      </div>
    </template>
  </aside>

  <button type="button" tabindex="-1" :aria-label="t.header.close" :class="`menu-backdrop ${menuCls}`" @click="closeMenu"></button>
  <div id="site-menu" :class="`menu ${menuCls}`" role="dialog" aria-modal="true" :aria-label="t.header.menuAria">
    <div class="menu__top">
      <span class="eyebrow eyebrow--light">{{t.clinic.brandLine}}</span>
      <button type="button" class="header__menu header__menu--light" @click="closeMenu">{{t.header.close}} <span aria-hidden="true" class="close-x">×</span></button>
    </div>
    <nav class="menu__nav" :aria-label="t.header.navAria">
      <template v-for="(item, $index) in navItems">
        <a :href="item.href" class="menu__link" @click="closeMenu"><span class="menu__num">{{item.num}}</span>{{item.label}}</a>
      </template>
    </nav>
    <div class="menu__foot">
      <a href="tel:+971000000000" dir="ltr">[PHONE NUMBER]</a>
      <span dir="ltr">[EMAIL ADDRESS]</span>
      <a href="/our-doctors" class="btn btn--gold" @click="closeMenu">{{t.header.bookVisit}} <span class="arrow" aria-hidden="true">→</span></a>
    </div>
  </div>

  <main>
    <!-- ============ HERO ============ -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero__bg" aria-hidden="true"></div>
      <div class="hero__photo">
        <video :ref="videoRef" src="/assets/videos/hero-smile.mp4" poster="/assets/images/hero-smile-poster.jpg" autoplay="" muted="" loop="" playsinline="" disablepictureinpicture="" aria-hidden="true" width="1280" height="720"></video>
      </div>
      <div class="container hero__content">
        <h1 id="hero-title" class="hero__title">{{t.hero.title.l1a}} <span class="script">{{t.hero.title.l1s}}</span><br><span class="script">{{t.hero.title.l2s}}</span> {{t.hero.title.l2b}}<br>{{t.hero.title.l3}}</h1>
        <p class="hero__lede">{{t.hero.lede}}</p> <p class="hero__lede hero__lede--short">{{heroShort}}</p>
        <div class="hero__bottom">
          <a href="/our-doctors" class="btn btn--gold">{{t.header.bookVisit}} <span class="arrow" aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <!-- ============ HERO BOOKING BAR (desktop, overlaps the hero) ============ -->
    <div class="hbook" aria-labelledby="hbook-title">
      <div class="container">
        <div class="hbook__card">
          <div class="hbook__head">
            <h2 id="hbook-title" class="hbook__title">{{t.heroBook.title}}</h2>
            <p class="hbook__note">{{t.heroBook.note}}</p>
          </div>
          <template v-if="hbForm">
            <form class="hbook__form" novalidate="" @submit="sendHB">
              <label class="hbook__field"><span>{{t.heroBook.name}}</span><input name="name" type="text" autocomplete="name" :placeholder="t.heroBook.namePh"></label>
              <label class="hbook__field"><span>{{t.heroBook.email}}</span><input name="email" type="email" autocomplete="email" dir="ltr" :placeholder="t.heroBook.emailPh"></label>
              <label class="hbook__field"><span>{{t.heroBook.phone}}</span><input name="phone" type="tel" inputmode="tel" maxlength="16" autocomplete="tel" dir="ltr" :placeholder="t.heroBook.phonePh"></label>
              <label class="hbook__field"><span>{{t.heroBook.treat}}</span><select name="treatment"><option value="">{{t.heroBook.treatPh}}</option><option>{{t.heroBook.o1}}</option><option>{{t.heroBook.o2}}</option><option>{{t.heroBook.o3}}</option><option>{{t.heroBook.o4}}</option></select></label>
              <button type="submit" class="hbook__submit">{{t.heroBook.submit}}</button>
              <label class="hbook__check"><input type="checkbox" name="consent"><span>{{t.contact.consentShort}}</span></label>
            </form>
            <template v-if="hbErr"><p class="hbook__err" role="alert">{{t.heroBook.err}}</p></template>
          </template>
          <template v-if="hbSent">
            <div class="hbook__done" role="status"><p class="hbook__doneT">{{t.heroBook.doneTitle}}</p><p class="hbook__doneM">{{t.heroBook.doneMsg}}</p><button type="button" class="hbook__again" @click="resetHB">{{t.heroBook.again}}</button></div>
          </template>
        </div>
      </div>
    </div>

    <!-- ============ ABOUT ============ -->
    <section id="founder" class="section about" aria-labelledby="about-title">
      <div class="container">
        <div class="about__grid">
          <div class="about__portrait">
            <img src="/assets/images/doctor-rawa-taher-portrait-v2.webp" :alt="doctorAlt" class="about__photo" width="471" height="468">
          </div>
          <div class="about__copy">
            <div class="section-head about__head">
              <p class="eyebrow eyebrow--line">{{t.about.eyebrow}}</p>
              <h2 id="about-title" class="display">{{t.about.title.before}} <span class="script">{{t.about.title.script}}</span> {{t.about.title.after}}</h2>
            </div>
            <p class="sr-only">{{manifesto.full}}</p><p class="manifesto__text about__reveal" aria-hidden="true" :ref="manifestoRef"><template v-for="(w, $index) in manifesto.words"><span :class="`rv__w ${w.cls}`">{{w.t}}</span></template></p>
            <div class="about__sign-row">
              <img src="/assets/images/doctor-rawa-taher-portrait-v2.webp" alt="" class="about__thumb" width="96" height="96">
              <p class="about__signature"><span class="script">{{t.clinic.doctorName}}</span><span class="about__role">{{t.clinic.doctorRole}}</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ ABOUT THE CLINIC ============ -->
    <section id="about" class="section aclinic" aria-labelledby="aclinic-title">
      <div class="container aclinic__grid">
        <figure class="aclinic__media">
          <img src="/assets/images/clinic-reception-3d.webp" :alt="t.aboutClinic.photoAlt" loading="lazy" width="1200" height="1400">
        </figure>
        <div class="aclinic__body">
          <p class="eyebrow eyebrow--line">{{t.aboutClinic.eyebrow}}</p>
          <h2 id="aclinic-title" class="display aclinic__title">{{t.aboutClinic.title.before}} <span class="script">{{t.aboutClinic.title.script}}</span> {{t.aboutClinic.title.after}}</h2>
          <p class="aclinic__p">{{t.aboutClinic.p1}}</p>
          <p class="aclinic__p">{{t.aboutClinic.p2}}</p>
          <dl class="aclinic__stats" :aria-label="t.aboutClinic.statsAria">
            <template v-for="(st, $index) in t.aboutClinic.stats"><div class="aclinic__stat"><dt>{{st.l}}</dt><dd>{{st.v}}</dd></div></template>
          </dl>
          <a href="/about#who" class="tlink aclinic__cta">{{t.aboutClinic.cta}} <span class="arrow" aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <!-- ============ TREATMENTS ============ -->
    <section id="treatments" class="section treatments" aria-labelledby="treatments-title">
      <div class="container">
        <div class="th">
          <span :class="`th__rule ${ruleCls}`" :ref="ruleRef" aria-hidden="true"></span>
          <p class="th__eyebrow">{{t.treatments.kicker}}</p>
          <h2 id="treatments-title" class="th__title">{{t.treatments.headline}} <span class="script th__script">{{t.treatments.headlineScript}}</span></h2>
          <p class="th__lede">{{t.treatments.lede}}</p>
        </div>
        <div class="ttabs">
          <div class="ttabs__bar" role="tablist" :aria-label="trAria">
            <template v-for="(tb, $index) in trTabs"><button type="button" role="tab" :class="`ttabs__tab ${tb.cls}`" :aria-selected="tb.sel" aria-controls="ttabs-panel" @click="tb.pick">{{tb.label}}</button></template>
            <span class="ttabs__ind" aria-hidden="true"></span>
          </div>
          <div id="ttabs-panel" class="ttabs__panel" role="tabpanel">
            <div :class="`trs ${tsCls}`" id="trs">
              <div class="trs__pin">
                <div class="trs__media">
                  <template v-for="(im, $index) in tsImgs"><img :class="`trs__img ${im.cls}`" :src="im.src" :alt="im.alt" :style="`object-position: ${im.pos}`" loading="lazy" width="900" height="1100"></template>
                  <div class="trs__count"><span>{{tsNum}}</span> / 05</div>
                  <div class="trs__bar"><span :style="tsBar"></span></div>
                </div>
                <div class="trs__copy">
                  <h3 class="trs__title">{{tsTitle}}</h3>
                  <p class="trs__lede">{{tsLede}}</p>
                  <ul class="trs__list">
                    <template v-for="(li, $index) in tsList"><li><a :href="li.h" :class="`trs__item ${li.cls}`" @mouseenter="li.pick" @focus="li.pick"><span class="trs__t">{{li.t}}</span><span class="trs__go" aria-hidden="true">→</span></a></li></template>
                  </ul>
                  <a :href="tsHref" class="tlink trs__cta">{{tsCta}} <span class="arrow" aria-hidden="true">→</span></a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- phone: the three departments one after another (no tab bar) -->
        <div class="tmob">
          <template v-for="(g, $index) in tmGroups">
            <article class="tmob__g">
              <h3 class="tmob__t">{{g.t}}</h3>
              <p class="tmob__l">{{g.l}}</p>
              <figure class="tmob__fig"><img :src="g.img" :alt="g.alt" :style="`object-position: ${g.pos}`" width="900" height="1100"></figure>
              <ul class="tmob__list"><template v-for="(li, $index) in g.list"><li><a :href="li.h" class="tmob__a">{{li.t}} <span class="arrow" aria-hidden="true">→</span></a></li></template></ul>
              <a :href="g.href" class="tlink tmob__cta">{{g.cta}} <span class="arrow" aria-hidden="true">→</span></a>
            </article>
          </template>
        </div>
      </div>
    </section>

    <!-- ============ SERVICES TICKER ============ -->
    <div class="marquee marquee--band" :aria-label="t.hero.servicesAria">
      <div class="marquee__track">
        <ul class="marquee__list">
          <template v-for="(m, $index) in t.hero.marquee"><li>{{m}}<span class="marquee__dot" aria-hidden="true"></span></li></template>
        </ul>
        <ul class="marquee__list" aria-hidden="true">
          <template v-for="(m, $index) in t.hero.marquee"><li>{{m}}<span class="marquee__dot" aria-hidden="true"></span></li></template>
        </ul>
      </div>
    </div>

    <!-- ============ WHY VERITAS ============ -->
    <section id="why" class="section why" aria-labelledby="why-title">
      <div class="container why__grid">
        <div class="why__copy">
          <p class="eyebrow eyebrow--line rv">{{t.why.eyebrow}}</p>
          <h2 id="why-title" class="display why__title rv">{{t.why.titleA}} <span class="script">{{t.why.titleB}}</span></h2>
          <ul class="why__list" :aria-label="t.why.aria">
            <template v-for="(it, $index) in whyItems"><li class="why__item rv"><span class="why__ico" aria-hidden="true"><template v-if="it.is_shield"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8 4.6 5.6v5.6c0 4.6 3.1 8.6 7.4 10 4.3-1.4 7.4-5.4 7.4-10V5.6z"></path><path d="m8.6 12.2 2.4 2.4 4.6-4.8"></path></svg></template><template v-if="it.is_info"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"></circle><path d="M12 7.6v5.6"></path><path d="M12 16.4v.1"></path></svg></template><template v-if="it.is_doc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.4h7l4 4v13.2H7z"></path><path d="M14 3.4v4h4"></path><path d="M9.6 12h5.6M9.6 15.2h5.6M9.6 18h3.4"></path></svg></template><template v-if="it.is_link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="17.4" cy="6" r="2.6"></circle><circle cx="6.6" cy="12" r="2.6"></circle><circle cx="17.4" cy="18" r="2.6"></circle><path d="m8.9 10.7 6.2-3.4M8.9 13.3l6.2 3.4"></path></svg></template></span><div><h3 class="why__t">{{it.t}}</h3><p class="why__d">{{it.d}}</p></div></li></template>
          </ul>
          <a href="/our-treatments" class="tlink why__more rv">{{t.aboutClinic.ctaTreat}} <span class="arrow" aria-hidden="true">→</span></a>
        </div>
        <figure class="why__media rv"><img src="/assets/images/why-dental-suite.webp" style="object-position: 34% 60%" :alt="t.why.photoAlt" loading="lazy" width="1200" height="1400"></figure>
      </div>
    </section>

    <!-- ============ OUR DOCTORS ============ -->
    <section id="team" class="team" aria-labelledby="team-title" :ref="teamRef">
      <div class="team__sticky">
        <div class="container team__inner">
          <div class="team__head">
            <div>
              <p class="eyebrow eyebrow--line">{{team.eyebrow}}</p>
              <h2 id="team-title" class="display">{{team.title.before}} <span class="script">{{team.title.script}}</span></h2>
            </div>
            <div class="team__nav"><button type="button" class="team__arw" aria-label="Previous doctor" @click="teamPrev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="team__arw" aria-label="Next doctor" @click="teamNext"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
          </div>
          <ul class="team__row" :ref="teamRowRef">
            <template v-for="(m, $index) in team.cards">
              <li :class="`tm ${m.cls}`" @click="m.pick">
                <div class="tm__photo">
                  <template v-if="m.hasPhoto"><img :src="m.src" :alt="m.alt" :style="`object-position: ${m.pos}`" loading="lazy"></template>
                  <template v-if="m.noPhoto">
                    <span class="tm__ph" aria-hidden="true">
                      <svg viewBox="0 0 740 1100" class="tm__mark"><defs><mask id="tmask"><rect width="740" height="1100" fill="#fff"></rect><rect x="0" y="390" width="740" height="315" fill="#000"></rect></mask></defs><path mask="url(#tmask)" fill="currentColor" fill-rule="evenodd" d="M367 5 A295 545 0 1 1 366.99 5 Z M367 32 A246 518 0 1 0 367.01 32 Z"></path></svg>
                      <span class="tm__ph-label">{{team.photoSoon}}</span>
                    </span>
                  </template>
                  <span class="tm__cap"><span class="tm__cap-title">{{m.title}}</span><span class="tm__cap-name">{{m.name}}</span><span class="tm__cap-spec">{{m.spec}}</span><span class="tm__cap-link">{{team.viewProfile}} →</span></span>
                </div>
                <a class="tm__link" :href="m.href" @click="m.go" :aria-label="m.linkLabel"></a>
                <div class="tm__body">
                  <p class="tm__title">{{m.title}}</p>
                  <h3 class="tm__name">{{m.name}}</h3>
                  <p class="tm__spec">{{m.spec}}</p>
                </div>
              </li>
            </template>
          </ul>
          <ol class="team__dots" aria-hidden="true">
            <template v-for="(m, $index) in team.cards"><li :class="m.cls"></li></template>
          </ol>
          <p class="team__more"><a href="/our-doctors">{{team.cta}} <span class="arrow" aria-hidden="true">→</span></a></p>
        </div>
      </div>
    </section>

    <!-- ============ APPROACH ============ -->
    <section id="approach" class="section approach" aria-labelledby="approach-title">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow eyebrow--line">{{t.approach.eyebrow}}</p>
          <h2 id="approach-title" class="display">{{t.approach.title.before}} <span class="script">{{t.approach.title.script}}</span> {{t.approach.title.after}}</h2>
        </div>
        <ol :class="`steps ${stepsCls}`" :ref="stepsRef">
          <template v-for="(s, $index) in approachSteps">
            <li :class="`step ${s.cls}`" :style="`--rot: ${s.rot}`" @click="s.flip" @mouseenter="s.hoverOn" @mouseleave="s.hoverOff"><figure class="step__media" @mousemove="s.tilt" @mouseleave="s.untilt"><img :src="s.img" :alt="s.alt" :style="`object-position: ${s.pos}`" loading="lazy"><span class="step__glare" aria-hidden="true"></span></figure><div class="step__text"><span class="step__num">{{s.num}}</span><h3 class="step__title">{{s.title}}</h3><p class="step__body">{{s.body}}</p></div></li>
          </template>
        </ol>
        <div class="steps__cta"><a class="am__btn" href="#contact">{{amCta}}</a></div>
      </div>
      <!-- desktop: pinned split — the method text on the left, photos crossfading on the right as you scroll -->
      <div class="am" :ref="amRef">
        <div class="am__sticky">
          <div class="am__left">
            <div class="am__head">
              <p class="eyebrow">{{t.approach.eyebrow}}</p>
              <p class="am__title"><span class="am__title-a">{{t.approach.title.before}}</span><span class="am__title-b script">{{t.approach.title.script}}</span></p>
            </div>
            <div class="am__body">
              <div class="am__texts">
                <template v-for="(m, $index) in amSteps">
                  <div :class="`am__text ${m.on}`" :aria-hidden="m.hidden">
                    <span class="am__k">{{m.k}}</span>
                    <h3 class="am__h">{{m.h}}</h3>
                    <p class="am__p">{{m.p}}</p>
                    <span class="am__tags">{{m.tags}}</span>
                  </div>
                </template>
              </div>
              <div class="am__foot">
                <a class="am__btn" href="#contact">{{amCta}}</a>
                <ol class="am__prog" aria-hidden="true">
                  <template v-for="(m, $index) in amSteps"><li :class="m.on"><span>{{m.n}}</span></li></template>
                </ol>
              </div>
            </div>
          </div>
          <div class="am__media">
            <template v-for="(m, $index) in amSteps">
              <img class="am__img" :src="m.img" :alt="m.alt" :style="`object-position: ${m.pos}`" loading="lazy">
            </template>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ TECHNOLOGY ============ -->
    <section id="technology" class="section tech" aria-labelledby="tech-title">
      <div class="container">
        <div class="tech__head">
          <p class="eyebrow eyebrow--line">{{t.tech.eyebrow}}</p>
          <h2 id="tech-title" class="display tech__title">{{t.tech.title.before}} <span class="script">{{t.tech.title.script}}</span></h2>
          <p class="tech__lede">{{t.tech.lede}}</p>
        </div>
        <ul class="tech__grid">
          <template v-for="(it, $index) in techItems"><li class="tech__item"><span class="tech__ico" aria-hidden="true"><template v-if="it.is_scan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="2"></rect><path d="M3.5 9h17M9 3.5v17"></path><circle cx="15" cy="15" r="2.4"></circle></svg></template><template v-if="it.is_tooth"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7.2 3.6c-2.4 0-3.8 2-3.4 4.6.4 2.4 1.2 3.6 1.6 6.4.4 3 1 5.8 2.4 5.8 1.6 0 1.6-4.6 4.2-4.6s2.6 4.6 4.2 4.6c1.4 0 2-2.8 2.4-5.8.4-2.8 1.2-4 1.6-6.4.4-2.6-1-4.6-3.4-4.6-2 0-3 1.2-4.8 1.2S9.2 3.6 7.2 3.6z"></path></svg></template><template v-if="it.is_guide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"></circle><circle cx="12" cy="12" r="3.4"></circle><path d="M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4"></path></svg></template><template v-if="it.is_smile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"></circle><path d="M8 13.6c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4"></path><path d="M9 9.4v.1M15 9.4v.1"></path></svg></template><template v-if="it.is_skin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5c3 3.6 5.5 6.8 5.5 10a5.5 5.5 0 0 1-11 0c0-3.2 2.5-6.4 5.5-10z"></path><path d="M9.6 14.2a2.6 2.6 0 0 0 2.4 2.4"></path></svg></template><template v-if="it.is_glow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"></path><circle cx="12" cy="12" r="2.2"></circle></svg></template></span><h3 class="tech__t">{{it.t}}</h3><p class="tech__d">{{it.d}}</p></li></template>
        </ul>
      </div>
    </section>


    <!-- ============ OUR CLINIC (from Contact) ============ -->
    <section class="ctp hctp" aria-labelledby="hctp-title">
      <div class="container">
        <div class="abw__head"><p class="eyebrow"><span class="cr-en">Inside the clinic</span><span class="cr-ar">داخل العيادة</span></p><h2 id="hctp-title" class="display"><span class="cr-en">See where <span class="script">you will be</span></span><span class="cr-ar">شاهد <span class="script">مكان زيارتك</span></span></h2><p class="abw__lede"><span class="cr-en">A calm, welcoming space in Jumeirah, designed so you feel at ease from the moment you arrive.</span><span class="cr-ar">مساحة هادئة ومرحبة في جميرا، صُممت لتشعر بالراحة منذ لحظة وصولك.</span></p></div>
        <ul class="ctp__grid" tabindex="0" aria-label="Clinic photos"><li class="ctp__item ctp__item--big"><img src="/assets/images/hero-full-mouth-implants.webp" alt="Veritas reception with the green logo wall" loading="lazy" width="1200" height="680"><span class="ctp__cap"><span class="cr-en">Reception</span><span class="cr-ar">الاستقبال</span></span></li><li class="ctp__item "><img src="/assets/images/hero-botox.webp" alt="Patient lounge with green and cream sofas" loading="lazy" width="1200" height="680"><span class="ctp__cap"><span class="cr-en">Patient lounge</span><span class="cr-ar">صالة المرضى</span></span></li><li class="ctp__item "><img src="/assets/images/hero-porcelain-veneers.webp" alt="Dentist showing a smile design on a tablet" loading="lazy" width="1200" height="680"><span class="ctp__cap"><span class="cr-en">Consultation room</span><span class="cr-ar">غرفة الاستشارة</span></span></li><li class="ctp__item "><img src="/assets/images/hero-same-day-implants.webp" alt="Dentist walking a patient along the corridor" loading="lazy" width="1200" height="680"><span class="ctp__cap"><span class="cr-en">Treatment corridor</span><span class="cr-ar">ممر العلاج</span></span></li><li class="ctp__item "><img src="/assets/images/hero-teeth-whitening-v2.webp" alt="Dentist checking tooth shade with a patient" loading="lazy" width="1200" height="680"><span class="ctp__cap"><span class="cr-en">Dental suite</span><span class="cr-ar">غرفة الأسنان</span></span></li></ul>
      </div>
    </section>
    <!-- ============ OUR CLINIC ============ -->
    <section id="book" class="booking" aria-labelledby="book-title">
      <div class="container">
        <div class="booking__head">
          <div>
            <p class="eyebrow eyebrow--line booking__eyebrow">{{t.booking.eyebrow}}</p>
            <h2 id="book-title" class="booking__title">{{t.booking.title.before}} <span class="script">{{t.booking.title.script}}</span> {{t.booking.title.after}}</h2>
          </div>
          <a href="/booking" class="btn btn--gold">{{t.booking.cta}} <span class="arrow" aria-hidden="true">→</span></a>
        </div>
        <ol class="booking__steps bj">
          <template v-for="(b, $index) in bookingSteps">
            <li class="bj__step"><span class="bj__n" aria-hidden="true">{{b.n}}</span><span class="booking__num">{{b.label}}</span><h3 class="booking__step-title">{{b.title}}</h3><p class="booking__body">{{b.body}}</p></li>
          </template>
        </ol>
        <p class="bj__note">{{t.booking.note}}</p>
      </div>
    </section>

    <!-- ============ PATIENT REVIEWS (placeholder) ============ -->
    <section id="reviews" class="section reviews" aria-labelledby="reviews-title">
      <div class="container">
        <div class="reviews__head">
          <div>
            <p class="eyebrow eyebrow--line">{{t.reviews.eyebrow}}</p>
            <h2 id="reviews-title" class="display reviews__title">{{t.reviews.title.before}} <span class="script">{{t.reviews.title.script}}</span></h2>
          </div>
          <p class="reviews__rating"><span class="reviews__stars" aria-hidden="true">★★★★★</span>{{t.reviews.rating}}</p>
        </div>
        <ul class="reviews__grid" tabindex="0" aria-label="Patient reviews">
          <template v-for="(r, $index) in t.reviews.items"><li class="rcard"><span class="rcard__stars" aria-hidden="true">★★★★★</span><blockquote class="rcard__q">“{{r.q}}”</blockquote><p class="rcard__who"><span class="rcard__n">{{r.n}}</span><span class="rcard__t">{{r.t}}</span></p></li></template>
        </ul>
        <div class="reviews__foot"><p class="reviews__note">{{t.reviews.note}}</p><a href="#reviews" class="tlink">{{t.reviews.cta}} <span class="arrow" aria-hidden="true">→</span></a></div>
      </div>
    </section>

    <!-- ============ FAQ ============ -->
    <section id="faq" class="section faq" aria-labelledby="faq-title">
      <div class="container faq__grid">
        <div>
          <p class="eyebrow eyebrow--line">{{t.faq.eyebrow}}</p>
          <h2 id="faq-title" class="faq__title">{{t.faq.titleLine1}}<br>{{t.faq.title.before}} <span class="script">{{t.faq.title.script}}</span></h2>
        </div>
        <ul class="faq__list">
          <template v-for="(f, $index) in faqs">
            <li class="faq__item">
              <h3><button :id="f.qid" type="button" class="faq__q" :aria-expanded="f.expanded" :aria-controls="f.aid" @click="f.toggle"><span>{{f.q}}</span><span :class="`faq__icon ${f.openCls}`" aria-hidden="true">+</span></button></h3>
              <div :id="f.aid" :class="`faq__a ${f.openCls}`" role="region" :aria-labelledby="f.qid"><div class="faq__a-inner"><p>{{f.a}}</p></div></div>
            </li>
          </template>
        </ul>
      </div>
    </section>

    <!-- ============ CONTACT ============ -->
    <section id="contact" class="section contact lt" aria-labelledby="contact-title">
      <div class="container">
        <div class="lt__grid">
          <div class="lt__intro">
            <p class="eyebrow">{{t.contact.eyebrow2}}</p>
            <h2 id="contact-title" class="display contact__title">{{t.contact.title.before}} <span class="script">{{t.contact.title.script}}</span> {{t.contact.title.after}}</h2>
            <p class="ov-book__lede">{{t.contact.lede}}</p>
            <p class="lt__talk">{{t.contact.talk}}</p>
            <div class="lt__btns">
              <a class="lt__btn" href="https://wa.me/9715XXXXXXXX" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path><path d="M9.1 8.2c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.9 1.3 1.7 2.2 2.2.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .5-.2 1.2-.7 1.5-.5.3-1.3.5-2.4.1-1.5-.5-2.8-1.5-3.8-2.8-.8-1-1.2-2-1.2-2.8 0-.8.3-1.3.6-1.6z" fill="currentColor"></path></svg><span dir="ltr">[+971 5X XXX XXXX]</span></a>
              <a class="lt__btn" href="mailto:hello@domain"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"></rect><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path></svg><span dir="ltr">[hello@domain]</span></a>
            </div>
          </div>
          <div class="lt__card callback" id="callback">
            <div class="lt__form">
          <template v-if="cbForm">
            <h3 class="lt__title">{{t.contact.callbackTitle}}</h3>
            <form novalidate="" @submit="sendCB">
              <div class="field"><label for="cb-name">{{t.contact.fullName}}</label><input id="cb-name" name="name" type="text" autocomplete="name" :placeholder="t.contact.namePlaceholder" :aria-invalid="cbE.nameInv"><template v-if="cbE.name"><p class="field__error" role="alert">{{t.contact.errors.name}}</p></template></div>
              <div class="field"><label for="cb-email">{{t.contact.emailLabel}}</label><input id="cb-email" name="email" type="email" autocomplete="email" dir="ltr" placeholder="you@example.com" :aria-invalid="cbE.emailInv"><template v-if="cbE.email"><p class="field__error" role="alert">{{t.contact.errors.email}}</p></template></div>
              <div class="field"><label for="cb-mobile">{{t.contact.phoneLabel}}</label><input id="cb-mobile" name="mobile" type="tel" inputmode="tel" maxlength="16" autocomplete="tel" dir="ltr" placeholder="+971 50 123 4567" :aria-invalid="cbE.mobileInv"><template v-if="cbE.mobile"><p class="field__error" role="alert">{{t.contact.errors.mobile}}</p></template></div>
              <div class="field"><label for="cb-treat">{{t.contact.treat}}</label><select id="cb-treat" name="treatment"><option value="">{{t.contact.treatPh}}</option><option>{{t.heroBook.o1}}</option><option>{{t.heroBook.o2}}</option><option>{{t.heroBook.o3}}</option><option>{{t.heroBook.o4}}</option></select></div>
              <label class="check"><input type="checkbox" name="consent"><span>{{t.contact.consentShort}}</span></label>
              <template v-if="cbE.consent"><p class="field__error" role="alert">{{t.contact.errors.consent}}</p></template>
              <button type="submit" class="btn btn--slate callback__submit">{{t.contact.submit}} <span class="arrow" aria-hidden="true">→</span></button>
            </form>
          </template>
          <template v-if="cbSent">
            <div class="callback__done" role="status">
              <p class="callback__done-head">{{cbThanks}}</p>
              <p>{{cbWill}}</p>
              <button type="button" class="btn btn--ghost" @click="resetCB">{{t.contact.another}}</button>
            </div>
          </template>
            </div>
            <figure class="lt__ph"><img src="/assets/images/clinic-reception-side-3d.webp" :alt="sideAlt.contact" loading="lazy" style="object-position: 30% 50%" width="800" height="1000"></figure>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ LOCATION ============ -->
    <section id="location" class="section location" aria-labelledby="location-title">
      <div class="container">
        <div class="location__head">
          <div>
            <p class="eyebrow eyebrow--line">{{t.location.eyebrow}}</p>
            <h2 id="location-title" class="display location__title">{{t.location.title.before}} <span class="script">{{t.location.title.script}}</span> {{t.location.title.after}}</h2>
          </div>
          <a href="https://maps.app.goo.gl/SCQacpQbVoGQsh5A7" target="_blank" rel="noopener" class="btn btn--ghost">{{t.location.directions}} <span aria-hidden="true">↗</span></a>
        </div>
        <div class="location__split">
        <figure class="location__photo">
          <img src="/assets/images/clinic-exterior.webp" :alt="t.location.photoAlt" width="1600" height="853" loading="lazy">
        </figure>
        <div class="map">
          <iframe class="map__frame" src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3611.579194521788!2d55.19713207538001!3d25.149913777741617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjXCsDA4JzU5LjciTiA1NcKwMTEnNTkuMCJF!5e0!3m2!1sen!2sae!4v1795606928130!5m2!1sen!2sae" :title="mapTitle" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ============ FOOTER ============ -->
  <footer class="footer ft2">
    <a href="#top" class="totop" aria-label="Back to top · العودة إلى الأعلى"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>
    <div class="container">
      <div class="ft2__cols">
        <div class="ft2__brand">
          <a href="/" class="ft2__logo" :aria-label="ft.homeAria"><svg class="ft2__svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 348.419 529.875" aria-hidden="true" dir="ltr" style="direction:ltr"> <defs> <clipPath id="vlogo-f0"> <path clip-rule="nonzero" d="M 311 207 L 347.839844 207 L 347.839844 273 L 311 273 Z M 311 207 "></path> </clipPath> <clipPath id="vlogo-f1"> <path clip-rule="nonzero" d="M 37 0.378906 L 311 0.378906 L 311 190 L 37 190 Z M 37 0.378906 "></path> </clipPath> <clipPath id="vlogo-f2"> <path clip-rule="nonzero" d="M 37 340 L 311 340 L 311 529.371094 L 37 529.371094 Z M 37 340 "></path> </clipPath> </defs> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 137.246094 351.414062 L 132.816406 351.414062 L 132.816406 370.425781 L 137.246094 370.425781 C 140.066406 370.425781 142.269531 369.589844 143.851562 367.917969 C 145.4375 366.246094 146.230469 363.914062 146.230469 360.917969 C 146.230469 357.925781 145.4375 355.59375 143.851562 353.921875 C 142.269531 352.246094 140.066406 351.414062 137.246094 351.414062 M 130.832031 371.125 L 130.832031 350.710938 L 137.246094 350.710938 C 139.5 350.710938 141.464844 351.140625 143.136719 351.996094 C 144.8125 352.851562 146.113281 354.042969 147.046875 355.570312 C 147.980469 357.09375 148.445312 358.878906 148.445312 360.917969 C 148.445312 362.960938 147.980469 364.746094 147.046875 366.273438 C 146.113281 367.796875 144.8125 368.988281 143.136719 369.84375 C 141.464844 370.699219 139.5 371.125 137.246094 371.125 Z M 130.832031 371.125 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 154.277344 350.710938 L 156.261719 350.710938 L 156.261719 363.019531 C 156.261719 365.371094 156.839844 367.203125 157.996094 368.515625 C 159.152344 369.828125 160.78125 370.484375 162.882812 370.484375 C 164.203125 370.484375 165.355469 370.226562 166.339844 369.710938 C 167.320312 369.195312 168.078125 368.484375 168.613281 367.570312 C 169.148438 366.65625 169.394531 365.605469 169.355469 364.417969 L 168.859375 350.710938 L 170.84375 350.710938 L 170.347656 364.417969 C 170.269531 366.753906 169.574219 368.523438 168.261719 369.726562 C 166.949219 370.933594 165.078125 371.535156 162.648438 371.535156 C 160.023438 371.535156 157.972656 370.773438 156.496094 369.246094 C 155.015625 367.71875 154.277344 365.625 154.277344 362.960938 Z M 154.277344 350.710938 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 182.566406 360.863281 L 179.828125 360.863281 L 179.828125 370.425781 L 182.566406 370.425781 C 186.125 370.425781 187.902344 368.832031 187.902344 365.644531 C 187.902344 362.457031 186.125 360.863281 182.566406 360.863281 M 181.925781 351.414062 L 179.828125 351.414062 L 179.828125 360.160156 L 181.898438 360.160156 C 184.96875 360.160156 186.503906 358.703125 186.503906 355.785156 C 186.503906 352.871094 184.976562 351.414062 181.925781 351.414062 M 177.84375 371.125 L 177.84375 350.710938 L 181.898438 350.710938 C 183.996094 350.710938 185.628906 351.148438 186.796875 352.023438 C 187.960938 352.898438 188.546875 354.113281 188.546875 355.671875 C 188.546875 356.816406 188.203125 357.792969 187.523438 358.601562 C 186.84375 359.40625 185.890625 359.957031 184.664062 360.25 L 184.664062 360.421875 C 186.339844 360.636719 187.644531 361.214844 188.589844 362.160156 C 189.53125 363.101562 190.003906 364.292969 190.003906 365.730469 C 190.003906 367.421875 189.351562 368.746094 188.046875 369.695312 C 186.746094 370.652344 184.917969 371.125 182.566406 371.125 Z M 177.84375 371.125 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 200.851562 352.230469 L 198.140625 360.863281 L 204.292969 360.863281 L 201.027344 352.230469 Z M 192.804688 371.125 L 200.648438 350.710938 L 202.453125 350.710938 L 210.300781 371.125 L 208.171875 371.125 L 204.554688 361.5625 L 197.933594 361.5625 L 194.929688 371.125 Z M 192.804688 371.125 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 215.023438 350.710938 L 217.007812 350.710938 L 217.007812 371.125 L 215.023438 371.125 Z M 215.023438 350.710938 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 0 208.425781 L 6.699219 208.425781 L 31.085938 263.988281 L 31.621094 263.988281 L 52.078125 208.425781 L 58.777344 208.425781 L 30.371094 272.203125 L 28.40625 272.203125 Z M 0 208.425781 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 72.710938 270.953125 L 72.710938 208.425781 L 99.957031 208.425781 L 99.957031 212.800781 L 84.324219 210.746094 C 81.585938 210.390625 79.738281 210.210938 78.785156 210.210938 L 78.785156 237.457031 C 79.558594 237.457031 81.40625 237.367188 84.324219 237.1875 L 98.972656 236.296875 L 98.972656 240.40625 L 84.324219 239.511719 C 81.40625 239.332031 79.558594 239.242188 78.785156 239.242188 L 78.785156 269.167969 C 79.859375 269.167969 81.734375 268.988281 84.414062 268.632812 L 100.226562 266.578125 L 100.226562 270.953125 Z M 72.710938 270.953125 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 118.984375 208.425781 L 130.953125 208.425781 C 137.265625 208.425781 142.164062 209.75 145.648438 212.398438 C 149.128906 215.050781 150.871094 218.757812 150.871094 223.519531 C 150.871094 227.214844 149.785156 230.28125 147.613281 232.722656 C 145.4375 235.164062 142.296875 236.800781 138.1875 237.636719 L 138.1875 238.171875 C 142.117188 238.945312 145.335938 240.792969 147.835938 243.710938 C 150.335938 246.628906 152.210938 250.230469 153.464844 254.519531 C 154.59375 258.449219 155.710938 261.5 156.8125 263.671875 C 157.914062 265.847656 159.136719 267.414062 160.476562 268.363281 C 161.816406 269.316406 163.40625 270.003906 165.253906 270.417969 L 165.253906 270.953125 L 161.59375 270.953125 C 158.972656 270.953125 156.8125 270.476562 155.117188 269.523438 C 153.417969 268.574219 151.972656 266.964844 150.785156 264.703125 C 149.59375 262.4375 148.460938 259.3125 147.390625 255.324219 C 145.660156 249.1875 143.371094 244.839844 140.511719 242.28125 C 137.652344 239.722656 134.167969 238.4375 130.058594 238.4375 L 129.523438 238.4375 L 129.523438 236.832031 L 130.058594 236.832031 C 139.648438 236.832031 144.441406 232.425781 144.441406 223.609375 C 144.441406 214.917969 139.945312 210.570312 130.953125 210.570312 L 125.058594 210.570312 L 125.058594 270.953125 L 118.984375 270.953125 Z M 118.984375 208.425781 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 176.332031 208.425781 L 182.40625 208.425781 L 182.40625 270.953125 L 176.332031 270.953125 Z M 176.332031 208.425781 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 219.921875 270.953125 L 219.921875 210.210938 C 219.027344 210.210938 217.183594 210.390625 214.382812 210.746094 L 196.875 212.980469 L 196.875 208.425781 L 249.042969 208.425781 L 249.042969 212.980469 L 231.535156 210.746094 C 228.734375 210.390625 226.890625 210.210938 225.996094 210.210938 L 225.996094 270.953125 Z M 219.921875 270.953125 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 273.519531 213.070312 L 265.210938 239.511719 L 284.058594 239.511719 L 274.054688 213.070312 Z M 248.863281 270.953125 L 272.894531 208.425781 L 278.433594 208.425781 L 302.460938 270.953125 L 295.941406 270.953125 L 284.863281 241.65625 L 264.585938 241.65625 L 255.386719 270.953125 Z M 248.863281 270.953125 "></path> <g clip-path="url(#vlogo-f0)"> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 311.480469 268.988281 L 312.019531 263.628906 L 312.554688 263.628906 C 314.875 265.65625 317.496094 267.234375 320.414062 268.363281 C 323.332031 269.496094 326.222656 270.0625 329.078125 270.0625 C 333.128906 270.0625 336.40625 268.945312 338.90625 266.710938 C 341.40625 264.480469 342.65625 261.484375 342.65625 257.734375 C 342.65625 255.648438 342.195312 253.714844 341.273438 251.925781 C 340.347656 250.140625 338.832031 248.324219 336.71875 246.480469 C 334.601562 244.632812 331.699219 242.636719 328.007812 240.492188 C 325.445312 239.007812 323.003906 237.441406 320.683594 235.804688 C 318.359375 234.167969 316.453125 232.261719 314.964844 230.085938 C 313.476562 227.914062 312.734375 225.308594 312.734375 222.269531 C 312.734375 217.746094 314.371094 214.097656 317.644531 211.328125 C 320.921875 208.558594 325.238281 207.175781 330.597656 207.175781 C 332.980469 207.175781 335.542969 207.429688 338.28125 207.933594 C 341.019531 208.441406 343.132812 209.082031 344.625 209.855469 L 344.175781 214.855469 L 343.640625 214.855469 C 340.246094 211.164062 335.898438 209.320312 330.597656 209.320312 C 326.785156 209.320312 323.722656 210.285156 321.398438 212.222656 C 319.074219 214.15625 317.914062 216.761719 317.914062 220.039062 C 317.914062 222.480469 318.554688 224.578125 319.835938 226.335938 C 321.113281 228.09375 322.765625 229.671875 324.792969 231.070312 C 326.816406 232.46875 328.992188 233.824219 331.3125 235.132812 C 333.992188 236.683594 336.597656 238.320312 339.128906 240.046875 C 341.660156 241.777344 343.742188 243.84375 345.382812 246.253906 C 347.019531 248.667969 347.839844 251.691406 347.839844 255.320312 C 347.839844 258.660156 347.0625 261.589844 345.515625 264.121094 C 343.96875 266.652344 341.777344 268.632812 338.949219 270.0625 C 336.121094 271.492188 332.832031 272.203125 329.078125 272.203125 C 326.699219 272.203125 323.898438 271.90625 320.683594 271.3125 C 317.46875 270.71875 314.398438 269.941406 311.480469 268.988281 Z M 311.480469 268.988281 "></path> </g> <g clip-path="url(#vlogo-f1)"> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 37.101562 188.941406 C 49.082031 140.082031 61.519531 84.410156 93.492188 44.078125 C 111.414062 22.105469 136.871094 3.644531 165.675781 0.652344 C 192.03125 -1.527344 218.410156 9.453125 237.296875 27.601562 C 242.816406 32.5 248.601562 38.726562 253.203125 44.488281 C 263.84375 57.246094 272.296875 72.097656 279.570312 87 C 280.664062 89.339844 283.1875 95.105469 284.28125 97.492188 C 286.996094 104.007812 290.136719 112.222656 292.476562 118.886719 C 299.855469 140.382812 305.550781 167.144531 310.738281 188.980469 C 310.738281 188.980469 282.140625 189.355469 282.140625 189.355469 C 280.546875 174.851562 278.488281 160.546875 275.921875 146.246094 C 271.996094 125.3125 266.34375 104.1875 258.152344 84.492188 C 252.953125 72.714844 246.753906 61.105469 239.128906 50.734375 C 234.433594 44.285156 228.597656 37.785156 222.878906 32.28125 C 209.683594 19.695312 191.96875 10.902344 173.511719 10.800781 C 154.871094 10.496094 137.871094 20.71875 124.191406 32.511719 C 95.707031 57.792969 82.710938 95.554688 74.433594 132.046875 C 70.265625 150.9375 67.46875 170.113281 65.117188 189.394531 Z M 37.101562 188.941406 "></path> </g> <g clip-path="url(#vlogo-f2)"> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 37.101562 340.808594 C 49.082031 389.667969 61.519531 445.339844 93.492188 485.671875 C 111.414062 507.644531 136.871094 526.105469 165.675781 529.097656 C 192.03125 531.277344 218.410156 520.296875 237.296875 502.148438 C 242.816406 497.25 248.601562 491.023438 253.203125 485.261719 C 263.84375 472.507812 272.296875 457.652344 279.570312 442.75 C 280.664062 440.410156 283.1875 434.640625 284.28125 432.257812 C 286.996094 425.746094 290.136719 417.527344 292.476562 410.863281 C 299.855469 389.367188 305.550781 362.605469 310.738281 340.769531 C 310.738281 340.769531 282.140625 340.394531 282.140625 340.394531 C 280.546875 354.898438 278.488281 369.203125 275.921875 383.503906 C 271.996094 404.4375 266.34375 425.5625 258.152344 445.257812 C 252.953125 457.035156 246.753906 468.648438 239.128906 479.015625 C 234.433594 485.464844 228.597656 491.964844 222.878906 497.46875 C 209.683594 510.054688 191.96875 518.847656 173.511719 518.953125 C 154.871094 519.253906 137.871094 509.03125 124.191406 497.242188 C 95.707031 471.957031 82.710938 434.195312 74.433594 397.703125 C 70.265625 378.8125 67.46875 359.636719 65.117188 340.355469 Z M 37.101562 340.808594 "></path> </g> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 45.691406 294.527344 L 42.984375 294.527344 L 42.984375 310.777344 L 45.691406 310.777344 C 51.488281 310.777344 54.386719 308.070312 54.386719 302.652344 C 54.386719 297.234375 51.488281 294.527344 45.691406 294.527344 M 39.753906 326.648438 L 39.753906 293.386719 L 45.691406 293.386719 C 49.523438 293.386719 52.503906 294.203125 54.625 295.835938 C 56.746094 297.464844 57.808594 299.738281 57.808594 302.652344 C 57.808594 305.566406 56.746094 307.839844 54.625 309.472656 C 52.503906 311.105469 49.523438 311.917969 45.691406 311.917969 L 42.984375 311.917969 L 42.984375 326.648438 Z M 39.753906 326.648438 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 68.074219 310.019531 C 68.074219 313.25 68.644531 316.074219 69.785156 318.5 C 70.925781 320.925781 72.523438 322.808594 74.582031 324.15625 C 76.640625 325.503906 79.035156 326.175781 81.757812 326.175781 C 84.484375 326.175781 86.875 325.503906 88.933594 324.15625 C 90.992188 322.808594 92.59375 320.914062 93.734375 318.476562 C 94.875 316.035156 95.445312 313.21875 95.445312 310.019531 C 95.445312 306.820312 94.875 304.007812 93.734375 301.585938 C 92.59375 299.160156 90.992188 297.269531 88.933594 295.90625 C 86.875 294.542969 84.484375 293.859375 81.757812 293.859375 C 79.035156 293.859375 76.648438 294.535156 74.605469 295.882812 C 72.5625 297.226562 70.964844 299.113281 69.808594 301.535156 C 68.652344 303.960938 68.074219 306.789062 68.074219 310.019531 M 64.460938 310.019531 C 64.460938 307.578125 64.898438 305.304688 65.769531 303.199219 C 66.640625 301.09375 67.859375 299.253906 69.425781 297.6875 C 70.996094 296.117188 72.832031 294.898438 74.941406 294.027344 C 77.046875 293.15625 79.320312 292.722656 81.757812 292.722656 C 84.199219 292.722656 86.472656 293.15625 88.578125 294.027344 C 90.683594 294.898438 92.523438 296.117188 94.089844 297.6875 C 95.65625 299.253906 96.878906 301.09375 97.75 303.199219 C 98.621094 305.304688 99.054688 307.578125 99.054688 310.019531 C 99.054688 312.457031 98.621094 314.730469 97.75 316.835938 C 96.878906 318.941406 95.65625 320.78125 94.089844 322.347656 C 92.523438 323.917969 90.683594 325.136719 88.578125 326.007812 C 86.472656 326.878906 84.199219 327.3125 81.757812 327.3125 C 79.320312 327.3125 77.046875 326.878906 74.941406 326.007812 C 72.832031 325.136719 70.996094 323.917969 69.425781 322.347656 C 67.859375 320.78125 66.640625 318.941406 65.769531 316.835938 C 64.898438 314.730469 64.460938 312.457031 64.460938 310.019531 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 109.035156 293.386719 L 112.265625 293.386719 L 112.265625 325.699219 C 112.867188 325.699219 113.816406 325.605469 115.117188 325.414062 L 123.003906 324.226562 L 123.003906 326.648438 L 109.035156 326.648438 Z M 109.035156 293.386719 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 135.691406 326.648438 L 135.691406 312.582031 L 123.90625 293.386719 L 127.519531 293.386719 L 138.117188 310.777344 L 138.402344 310.777344 L 146.859375 293.386719 L 150.46875 293.386719 L 139.113281 311.917969 L 139.113281 326.648438 Z M 135.691406 326.648438 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 182.78125 322.5625 L 182.5 325.460938 C 181.609375 325.839844 180.535156 326.175781 179.265625 326.460938 C 178 326.742188 176.714844 326.957031 175.417969 327.101562 C 174.117188 327.242188 172.960938 327.316406 171.949219 327.316406 C 169.382812 327.316406 167.007812 326.878906 164.820312 326.007812 C 162.636719 325.136719 160.726562 323.925781 159.09375 322.371094 C 157.460938 320.820312 156.1875 318.992188 155.269531 316.886719 C 154.351562 314.777344 153.890625 312.488281 153.890625 310.019531 C 153.890625 307.546875 154.351562 305.257812 155.269531 303.152344 C 156.1875 301.042969 157.460938 299.214844 159.09375 297.664062 C 160.726562 296.113281 162.636719 294.898438 164.820312 294.027344 C 167.007812 293.15625 169.382812 292.722656 171.949219 292.722656 C 172.992188 292.722656 174.164062 292.800781 175.464844 292.957031 C 176.761719 293.117188 178.03125 293.332031 179.265625 293.601562 C 180.503906 293.871094 181.546875 294.179688 182.402344 294.527344 L 182.164062 297.1875 L 181.878906 297.1875 C 180.707031 296.113281 179.234375 295.285156 177.460938 294.71875 C 175.6875 294.148438 173.847656 293.863281 171.949219 293.863281 C 169.097656 293.863281 166.585938 294.535156 164.417969 295.882812 C 162.246094 297.226562 160.550781 299.113281 159.332031 301.535156 C 158.113281 303.960938 157.503906 306.785156 157.503906 310.019531 C 157.503906 313.28125 158.113281 316.117188 159.332031 318.523438 C 160.550781 320.929688 162.238281 322.808594 164.394531 324.15625 C 166.546875 325.5 169.066406 326.175781 171.949219 326.175781 C 174.101562 326.175781 176.105469 325.824219 177.960938 325.128906 C 179.8125 324.433594 181.324219 323.578125 182.5 322.5625 Z M 182.78125 322.5625 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 192.285156 293.386719 L 195.519531 293.386719 L 195.519531 325.699219 C 196.117188 325.699219 197.070312 325.605469 198.367188 325.414062 L 206.257812 324.226562 L 206.257812 326.648438 L 192.285156 326.648438 Z M 192.285156 293.386719 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 214.191406 293.386719 L 217.421875 293.386719 L 217.421875 326.648438 L 214.191406 326.648438 Z M 214.191406 293.386719 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 229.066406 326.648438 L 230.253906 292.722656 L 230.824219 292.722656 L 254.726562 321.613281 L 255.007812 321.613281 L 253.964844 293.386719 L 257.195312 293.386719 L 256.007812 327.3125 L 255.4375 327.3125 L 231.535156 298.421875 L 231.25 298.421875 L 232.296875 326.648438 Z M 229.066406 326.648438 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 268.835938 293.386719 L 272.070312 293.386719 L 272.070312 326.648438 L 268.835938 326.648438 Z M 268.835938 293.386719 "></path> <path fill-rule="nonzero" fill="currentColor" fill-opacity="1" d="M 310.9375 322.5625 L 310.652344 325.460938 C 309.765625 325.839844 308.6875 326.175781 307.421875 326.460938 C 306.152344 326.742188 304.871094 326.957031 303.574219 327.101562 C 302.273438 327.242188 301.117188 327.316406 300.101562 327.316406 C 297.539062 327.316406 295.160156 326.878906 292.976562 326.007812 C 290.789062 325.136719 288.878906 323.925781 287.25 322.371094 C 285.617188 320.820312 284.34375 318.992188 283.425781 316.886719 C 282.507812 314.777344 282.046875 312.488281 282.046875 310.019531 C 282.046875 307.546875 282.507812 305.257812 283.425781 303.152344 C 284.34375 301.042969 285.617188 299.214844 287.25 297.664062 C 288.878906 296.113281 290.789062 294.898438 292.976562 294.027344 C 295.160156 293.15625 297.539062 292.722656 300.101562 292.722656 C 301.148438 292.722656 302.320312 292.800781 303.621094 292.957031 C 304.917969 293.117188 306.1875 293.332031 307.421875 293.601562 C 308.65625 293.871094 309.703125 294.179688 310.558594 294.527344 L 310.320312 297.1875 L 310.035156 297.1875 C 308.863281 296.113281 307.390625 295.285156 305.617188 294.71875 C 303.84375 294.148438 302.003906 293.863281 300.101562 293.863281 C 297.253906 293.863281 294.742188 294.535156 292.574219 295.882812 C 290.402344 297.226562 288.707031 299.113281 287.488281 301.535156 C 286.269531 303.960938 285.65625 306.785156 285.65625 310.019531 C 285.65625 313.28125 286.269531 316.117188 287.488281 318.523438 C 288.707031 320.929688 290.394531 322.808594 292.546875 324.15625 C 294.703125 325.5 297.222656 326.175781 300.101562 326.175781 C 302.257812 326.175781 304.261719 325.824219 306.113281 325.128906 C 307.96875 324.433594 309.480469 323.578125 310.652344 322.5625 Z M 310.9375 322.5625 "></path> </svg></a>
          <p class="ft2__about">{{ft.about}}</p>
          <p class="ft2__lic ftdha"><span class="ftdha__ico" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 4.6 5.6v5.6c0 4.6 3.1 8.6 7.4 10 4.3-1.4 7.4-5.4 7.4-10V5.6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m8.6 12.2 2.4 2.4 4.6-4.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="ftdha__txt"><span class="ftdha__k"><span class="cr-en">DHA licence</span><span class="cr-ar">ترخيص هيئة الصحة بدبي</span></span><span class="ftdha__v"><span class="cr-en">[Facility licence no.]</span><span class="cr-ar">[رقم ترخيص المنشأة]</span></span></span></p><a href="/our-doctors#od" class="ft2__btn ft2__btn--m">{{ft.book}} <span class="arrow" aria-hidden="true">→</span></a>
        </div>
        <div>
          <p class="ft2__h">{{ft.touch}}</p>
          <ul class="ft2__social" :aria-label="ft.socialAria">
            <li><a href="#" aria-label="Facebook" title="Facebook" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5h2.5V5.2H14c-2.2 0-3.6 1.5-3.6 3.7v1.9H8v3.2h2.4V20h3.3v-6h2.5l.4-3.2h-2.9V9.2c0-.4.3-.7.7-.7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path></svg></a></li>
            <li><a href="#" aria-label="Instagram" title="Instagram" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.5"></rect><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"></circle><circle cx="16.8" cy="7.2" r="1" fill="currentColor"></circle></svg></a></li>
            <li><a href="#" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"></rect><path d="M8.3 10.5V16M8.3 7.9v.1M11.5 16v-5.5M11.5 13c0-1.5 1-2.6 2.3-2.6s2 .9 2 2.4V16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg></a></li>
            <li><a href="#" aria-label="YouTube" title="YouTube" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6" width="17" height="12" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.5"></rect><path d="M10.5 9.6v4.8l4-2.4z" fill="currentColor"></path></svg></a></li>
          </ul>
          <ul class="ft2__list">
            <li><a href="mailto:hello@domain"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"></rect><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path></svg><span dir="ltr">[hello@domain]</span></a></li>
            <li><a href="tel:+9714XXXXXXX"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.8h2.6l1.3 4.1-1.9 1.3a11 11 0 0 0 6.2 6.2l1.3-1.9 4.1 1.3v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 6a2 2 0 0 1 2-2.2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path></svg><span><span dir="ltr">[+971 4 XXX XXXX]</span> ({{ft.clinic}})</span></a></li>
            <li><a href="https://wa.me/9715XXXXXXXX" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path><path d="M9.1 8.2c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.9 1.3 1.7 2.2 2.2.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .5-.2 1.2-.7 1.5-.5.3-1.3.5-2.4.1-1.5-.5-2.8-1.5-3.8-2.8-.8-1-1.2-2-1.2-2.8 0-.8.3-1.3.6-1.6z" fill="currentColor"></path></svg><span><span dir="ltr">[+971 5X XXX XXXX]</span> ({{ft.wa}})</span></a></li>
          </ul>
        </div>
        <nav :aria-label="ft.links">
          <p class="ft2__h">{{ft.links}}</p>
          <ul class="ft2__links">
            <template v-for="(fl, $index) in ft.nav"><li><a :href="fl.href">{{fl.l}}</a></li></template>
          </ul>
        </nav>
        <div>
          <p class="ft2__h">{{ft.visit}}</p>
          <ul class="ft2__list ft2__list--plain">
            <li><a href="https://maps.app.goo.gl/SCQacpQbVoGQsh5A7" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path><circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" stroke-width="1.5"></circle></svg><span>{{ft.addr}}</span></a></li>
            <li><span class="ft2__row"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5"></circle><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg><span>{{ft.hours}}</span></span></li>
            <li><span class="ft2__row"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"></rect><path d="M10 16.5v-9h3a2.6 2.6 0 0 1 0 5.2h-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg><span>{{ft.parking}}</span></span></li>
          </ul>
          <a href="/our-doctors#od" class="ft2__btn">{{ft.book}} <span class="arrow" aria-hidden="true">→</span></a>
        </div>
      </div>
      <div class="footer__bar">
        <span>© 2026 {{t.footer.copyright}}</span>
        <div class="footer__legal">
          <a href="/privacy-policy">{{t.footer.privacy}}</a>
          <a href="/terms-and-conditions">{{t.footer.terms}}</a>
          <span class="footer__langs">
            <button type="button" lang="en" :aria-pressed="isEn" :class="enCls" @click="setEn">English</button>
            ·
            <button type="button" lang="ar" :aria-pressed="isAr" :class="arCls" @click="setAr">العربية</button>
          </span>
        </div>
      </div>
    </div>
  </footer>
  <aside class="wa-fab-wrap" aria-label="WhatsApp"><a class="wa-fab" href="https://wa.me/9715XXXXXXXX" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.97 12.97 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.62c-2.05 0-4.06-.55-5.8-1.6l-.42-.25-3.96 1.04 1.06-3.86-.27-.4A10.6 10.6 0 0 1 5.4 16c0-5.87 4.77-10.64 10.64-10.64S26.66 10.13 26.66 16 21.9 26.62 16.04 26.62Zm5.83-7.96c-.32-.16-1.9-.94-2.19-1.04-.3-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.83.67.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z"></path></svg></a></aside>
</div>
</template>

<script>
import { defineComponent } from 'vue'
import Logic from '~/logic/home.js'
import { useDcPage } from '~/composables/useDcPage.js'

const PAGE = {
  "title": "Veritas Polyclinic Dubai – Home",
  "route": "/",
  "css": "/css/home.css",
  "links": [
    {
      "rel": "icon",
      "type": "image/png",
      "href": "/assets/images/favicon.png"
    },
    {
      "rel": "apple-touch-icon",
      "href": "/assets/images/favicon.png"
    },
    {
      "rel": "preconnect",
      "href": "https://fonts.googleapis.com"
    },
    {
      "rel": "stylesheet",
      "href": "https://fonts.googleapis.com/css2?family=Aboreto&family=Marcellus&family=Lato:wght@300;400;700&family=Pinyon+Script&family=El+Messiri:wght@400;500&family=Aref+Ruqaa&family=Tajawal:wght@300;400;500;700&display=swap"
    }
  ],
  "metas": [],
  "defaults": {
    "language": "en",
    "showMenuOpen": false,
    "showIntro": true
  }
}

export default defineComponent({
  name: 'HomeView',
  props: { locale: { type: String, default: 'en' } },
  setup(props) {
    return useDcPage(Logic, { ...PAGE, locale: props.locale })
  }
})
</script>
