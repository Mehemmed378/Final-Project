
document.addEventListener("DOMContentLoaded", () => {
    const sliderContainer = document.querySelector(".hut-slider");
    const slides = document.querySelectorAll(".hut-slider__item");
    let currentIndex = 0;
  
    const showSlide = (index) => {
        slides.forEach((slide, i) => {
            slide.style.display = i === index ? "block" : "none";
        });
    };
  
    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    };
  
    const startSlideshow = () => {
        showSlide(currentIndex);
        setInterval(nextSlide, 3000); 
    };
  
    startSlideshow();
  });
  

  
 
  document.addEventListener("DOMContentLoaded", () => {
    const sliderContainer = document.querySelector(".area-slider");
    const slides = document.querySelectorAll(".area-slider__item");
    let currentIndex = 0;
  
    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        slide.style.display = i === index ? "block" : "none";
      });
    };
  
    const nextSlide = () => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    };
  
    const startSlideshow = () => {
      showSlide(currentIndex);
      setInterval(nextSlide, 3000); // Change slide every 3 seconds
    };
  
    startSlideshow();
  });
  
  
  
  
  
  
  
 
  function selectTab(category) {
    const allTabs = document.querySelectorAll('.tab__item-text');
    const allButtons = document.querySelectorAll('.tab-menu__item');
  
    
    allTabs.forEach((tab) => tab.classList.remove('active'));
    allButtons.forEach((btn) => btn.classList.remove('tab1_active'));
  
    
    document.getElementById(`tab1Content${category}`).classList.add('active');
    document.querySelector(`#menu1Tab${category}`).classList.add('tab1_active');
  }
  
  function selectTab2(category) {
    const allTabs = document.querySelectorAll('.tab__item-text');
    const allButtons = document.querySelectorAll('.tab2');
  

    allTabs.forEach((tab) => tab.classList.remove('active'));
    allButtons.forEach((btn) => btn.classList.remove('tab2_active'));
  
    
    document.getElementById(`tab2Content${category}`).classList.add('active');
    document.querySelector(`.tab2:nth-child(${category})`).classList.add('tab2_active');
  }
  
  function selectTab3(category) {
    const allTabs = document.querySelectorAll('.tab__item-text');
    const allButtons = document.querySelectorAll('.tab3');
  
   
    allTabs.forEach((tab) => tab.classList.remove('active'));
    allButtons.forEach((btn) => btn.classList.remove('tab3_active'));
  
   
    document.getElementById(`tab3Content${category}`).classList.add('active');
    document.querySelector(`#menu3Tab${category}`).classList.add('tab3_active');
  }
  
  
  
  
  
  
  /********************************** */
  document.addEventListener("DOMContentLoaded", () => {
    const slider = document.querySelector('.about-slider'); 
    const slides = document.querySelectorAll('.about-slider__item'); 
    let currentIndex = 0;
    const totalSlides = slides.length; 
    const slideInterval = 3000; 
  
    // Function to show the current slide
    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        slide.style.display = i === index ? 'block' : 'none'; // Show the current slide and hide others
      });
    };
  
    // Function to go to the next slide
    const nextSlide = () => {
      currentIndex = (currentIndex + 1) % totalSlides; // Loop back to the first slide after the last one
      showSlide(currentIndex);
    };
  
    // Automatically switch slides every few seconds
    setInterval(nextSlide, slideInterval);
  
    // Initialize the slider by showing the first slide
    showSlide(currentIndex);
  });
  
  function selectTab(tabNumber) {
    // Remove 'active' class from all tabs
    document.querySelectorAll('.tab-menu__item').forEach(tab => tab.classList.remove('tab1_active'));
    
    // Add 'active' class to the selected tab
    document.getElementById(`menu1Tab${tabNumber}`).classList.add('tab1_active');
    
    // Show the corresponding content
    document.querySelectorAll('.tab__item-text').forEach(content => content.style.display = 'none');
    document.getElementById(`tab1Content${tabNumber}`).style.display = 'block';
  }
  
  
  
  
  
  
  
  /* When the user clicks on the button,
   toggle between hiding and showing the dropdown content */
  
   const dropBtn = document.querySelector(".dropbtn"); 
  
  
   function myFunction() {
     document.getElementById("myDropdown").classList.toggle("show");
  
   }
  
  // Close the dropdown menu if the user clicks outside of it
   window.onclick = function(event) {
     if (!event.target.matches('.dropbtn')) {
       var dropdowns = document.getElementsByClassName("dropdown-content");
       var i;
       for (i = 0; i < dropdowns.length; i++) {
         var openDropdown = dropdowns[i];
         if (openDropdown.classList.contains('show')) {
           openDropdown.classList.remove('show');
         }
       }
     }
   }
  
  const germanyLang = document.querySelector(".germany");
  const englishLang = document.querySelector(".english");
  const dutchLang = document.querySelector(".dutch");
  
  
  germanyLang.addEventListener("click", function(){
  
      dropBtn.style.background = "url('./images/icon/germany.svg')";
  })
  
  englishLang.addEventListener("click", function(){
  
      dropBtn.style.background = "url('./images/icon/united-kingdom.svg')";
  })
  
  dutchLang.addEventListener("click", function(){
  
      dropBtn.style.background = "url('./images/icon/denmark.svg')";
  })
  
  
  
  
  
  
  
  
  
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".mobileMenu");
  
  hamburger.addEventListener("click", mobileMenu);
  
  function mobileMenu() {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
  }
  
  const navLink = document.querySelectorAll(".menu__link");
  
  navLink.forEach(n => n.addEventListener("click", closeMenu));
  
  function closeMenu() {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
  }
  ///////////////////////////////////
  
  
  document.addEventListener("DOMContentLoaded", function() {
    const sliderTrack = document.querySelector('.slider__section'); // slider__section elementini seçirik
    const totalSlides = document.querySelectorAll('.slider__item').length; // slider__item sayını alırıq
  
    console.log(sliderTrack); // Slider track doğru təyin edildimi yoxlayırıq
    console.log(totalSlides); // totalSlides doğru sayılırmı yoxlayırıq
  
    // if (!sliderTrack || totalSlides === 0) {
    //     console.error("Slider track or slides not found!");
    //     return;
    // }
  
    let currentSlide = 0;
  
    // Sliderın növbəti slaydına keçmək
    function goToNextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
        } else {
            currentSlide = 0; // İlk slayda qayıdır
        }
        updateSliderPosition();
    }
  
    // Sliderın əvvəlki slaydına keçmək
    function goToPrevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
        } else {
            currentSlide = totalSlides - 1; // Son slayda qayıdır
        }
        updateSliderPosition();
    }
  
    // Slider mövqeyini yeniləyir
    function updateSliderPosition() {
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
  
    // Növbəti və əvvəlki düymələrinə hadisələr əlavə edirik
    const prevButton = document.querySelector('.slider__arrow--prev');
    const nextButton = document.querySelector('.slider__arrow--next');
  
    prevButton.addEventListener('click', goToPrevSlide);
    nextButton.addEventListener('click', goToNextSlide);
  
    // Avtomatik slayd dəyişməsi üçün setInterval istifadə edirik
    setInterval(goToNextSlide, 3000); // Hər 3 saniyədən bir növbəti slayda keçir
  });
  
    
 
  
  
  const filterButtons1 = document.querySelectorAll('.section-slider1 .section-slider__page');
  const portfolioItems1 = document.querySelectorAll('.section-slider1 .section-slider__item');
  filterButtons1.forEach(button => {
      button.addEventListener('click', () => {
          const filter = button.getAttribute('data-filter');
          portfolioItems1.forEach(item => {
              const category = item.getAttribute('data-category');
              if (filter === category) {
                  item.classList.remove('hidden');
              } else {
                  item.classList.add('hidden');
              }
          });
      });
  });
  ///////////////
  const filterButtons2 = document.querySelectorAll('.section-slider2 .section-slider__page');
  const portfolioItems2 = document.querySelectorAll('.section-slider2 .section-slider__item');
  filterButtons2.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        portfolioItems2.forEach(item => {
            const category = item.getAttribute('data-category');
            if (filter === category) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
  });
  ///////////////
  const filterButtons3 = document.querySelectorAll('.section-slider3 .section-slider__page');
  const portfolioItems3 = document.querySelectorAll('.section-slider3 .section-slider__item');
  filterButtons3.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        portfolioItems3.forEach(item => {
            const category = item.getAttribute('data-category');
            if (filter === category) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });
  });
  
  document.addEventListener("DOMContentLoaded", () => {
    const accordionTriggers = document.querySelectorAll('.accordion-item__trigger');
  
    accordionTriggers.forEach(trigger => {
      trigger.addEventListener('click', function () {
        const content = this.nextElementSibling; // Select the content element
  
        // Check if content is already open
        const isOpen = content.style.display === 'block';
  
        // Close all open accordions
        document.querySelectorAll('.accordion-item__content').forEach(item => item.style.display = 'none');
        document.querySelectorAll('.accordion-item__trigger').forEach(btn => btn.classList.remove('accordion-active'));
  
        // Open the clicked accordion if it was not already open
        if (!isOpen) {
          content.style.display = 'block';
          this.classList.add('accordion-active');
        }
      });
    });
  });