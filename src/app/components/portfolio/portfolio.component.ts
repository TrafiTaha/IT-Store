import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';

declare var $: any; // Declare jQuery for TypeScript

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css']
})
export class PortfolioComponent implements OnInit, AfterViewInit, OnDestroy {
  private isotopeInitialized = false;
  private resizeTimer: any;

  constructor() { }

  ngOnInit(): void {
    // Add window resize handler to reinitialize isotope on window resize
    $(window).on('resize', () => {
      clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => {
        if (this.isotopeInitialized) {
          this.reinitializeIsotope();
        }
      }, 300);
    });
  }

  ngAfterViewInit(): void {
    // Initialize only once with a slight delay to ensure DOM is fully rendered
    if (!this.isotopeInitialized) {
      setTimeout(() => {
        this.initPortfolioFilter();
      }, 500);
    }
  }

  ngOnDestroy(): void {
    // Clean up
    $(window).off('resize');
    clearTimeout(this.resizeTimer);

    // Destroy isotope instance if it exists
    if (this.isotopeInitialized && $('.filter-layout').length) {
      $('.filter-layout').isotope('destroy');
      this.isotopeInitialized = false;
    }
  }

  // Method to reinitialize isotope (useful after window resize)
  private reinitializeIsotope(): void {
    if ($('.filter-layout').length && $.fn.isotope) {
      // Get current filter value
      const currentFilter = $('.portfolio-filter li.active').attr('data-filter');
      const filterValue = currentFilter === '.filter-item' ? '*' : currentFilter;

      // Reinitialize with animation disabled initially
      $('.filter-layout').isotope('destroy');

      // First initialize with no animation
      $('.filter-layout').isotope({
        layoutMode: 'masonry',
        itemSelector: '.filter-item',
        masonry: {
          columnWidth: '.filter-item'
        },
        filter: filterValue,
        transitionDuration: 0
      });

      // Then re-enable animation after initial layout
      setTimeout(() => {
        $('.filter-layout').isotope({
          transitionDuration: '0.4s'
        });
      }, 100);
    }
  }

  /**
   * Initialize portfolio filter functionality
   */
  private initPortfolioFilter(): void {
    // Check if jQuery and isotope plugin are available
    if (typeof $ !== 'undefined') {
      try {
        // Initialize isotope immediately instead of waiting for window load
        setTimeout(() => {
          if ($('.filter-layout').length && $.fn.isotope) {
            // Initialize isotope with proper configuration and disable initial animation
            $('.filter-layout').isotope({
              layoutMode: 'masonry',
              itemSelector: '.filter-item',
              masonry: {
                columnWidth: '.filter-item'
              },
              // Disable initial animation to prevent repetition
              transitionDuration: 0
            });

            // After initial layout, enable transitions for subsequent filtering
            setTimeout(() => {
              $('.filter-layout').isotope({
                transitionDuration: '0.4s'
              });
            }, 100);

            // Make sure initial layout is correct
            $('.filter-layout').isotope('layout');

            // Set flag that isotope is initialized
            this.isotopeInitialized = true;

            // Portfolio filter click handler
            $('.portfolio-filter li').off('click').on('click', function(this: HTMLElement) {
              const $this = $(this);
              const filterValue = $this.attr('data-filter');

              console.log('Filter clicked:', filterValue);

              // Remove active class from all items and add to current
              $('.portfolio-filter li').removeClass('active');
              $this.addClass('active');

              // Filter items - use * for "All" or the specific filter value
              const filterSelector = filterValue === '.filter-item' ? '*' : filterValue;
              console.log('Applying filter:', filterSelector);

              if ($('.filter-layout').length && $.fn.isotope) {
                // Apply filter with controlled animation
                $('.filter-layout').isotope({
                  filter: filterSelector,
                  transitionDuration: '0.4s'
                });
              }

              return false;
            });
          } else {
            console.warn('Isotope plugin not found or filter-layout not in DOM');
          }
        }, 500); // Short delay to ensure DOM is ready
      } catch (error) {
        console.error('Error initializing portfolio filter:', error);
      }
    } else {
      console.error('jQuery is not defined');
    }
  }
}
