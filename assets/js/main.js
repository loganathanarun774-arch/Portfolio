/*=============== HOME SPLIT TEXT ===============*/
const { animate,text,stagger  }=anime
const { chars : chars1 }=text.spilt('home--profession-1', {chars : true})
const { chars : chars2 }=text.spilt('home--profession-2', {chars : true})

animate(chars1, {
  y: [
    { to: ['100%', '0%'] },
    { to: '-100%', delay: 4000, ease: 'in(3)' }
  ],
  duration: 900,
  ease: 'out(3)',
  delay: stagger(80),
  loop: true,
});

animate(chars2, {
  y: [
    { to: ['100%', '0%'] },
    { to: '-100%', delay: 4000, ease: 'in(3)' }
  ],
  duration: 900,
  ease: 'out(3)',
  delay: stagger(80),
  loop: true,
});



/*=============== SWIPER PROJECTS ===============*/
const swiperprojects = new Swiper('.projects__swiper', {
  loop: true,
  spaceBetween: 24,
  SildesPerView: 'auto',
  grabCursor: true,
  Spead:600,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
})


/*=============== WORK TABS ===============*/


/*=============== SERVICES ACCORDION ===============*/


/*=============== TESTIMONIALS OF DUPLICATE CARDS ===============*/


/*=============== COPY EMAIL IN CONTACT ===============*/
// Fix 1: Properly declare variables with const
const copyBtn = document.getElementById('contact-btn');
const copyEmail = document.getElementById('contact-email').textContent;

// Fix 2: Correct event listener syntax (remove extra parentheses and fix arrow function)
copyBtn.addEventListener('click', () => {
    // Fix 3: Remove extra spaces in property access
    // Fix 4: Add error handling for clipboard API
    navigator.clipboard.writeText(copyEmail).then(() => {
        copyBtn.innerHTML = 'Copied <i class="ri-checkbox-circle-fill"></i>';

        // Restore button text after 3 seconds
        setTimeout(() => {
            copyBtn.innerHTML = 'Copy Email <i class="ri-file-copy-2-line"></i>';
        }, 3000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        // Optional: Show error message to user
        copyBtn.innerHTML = 'Failed to copy <i class="ri-error-warning-line"></i>';
        setTimeout(() => {
            copyBtn.innerHTML = 'Copy Email <i class="ri-file-copy-2-line"></i>';
        }, 3000);
    });
});


/*=============== CURRENT YEAR OF THE FOOTER ===============*/ 
const textYear = document.getElementById('footer-year'),
      currentYear = new Date().getFullYear()
//each year update to the current year
textYear.textContent = currentYear


/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/


/*=============== CUSTOM CURSOR ===============*/


/* Hide custom cursor on links */


/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = scrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
    //reset: true
})

sr.reveal('home__image, projects__container, work__container, contact__container ')
sr.reveal('home__data', {delay: 900, origin: 'bottom'})
sr.reveal('home__info', {delay: 1200, origin: 'bottom'})
sr.reveal('home__social, home__cv', {delay: 1500})
sr.reveal('about__data', {origin: 'left'})
sr.reveal('about__image', { origin: 'right'})