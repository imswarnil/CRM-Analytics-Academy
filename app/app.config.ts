export default defineAppConfig({
  ui: {
    // Calm web-app look (2026-12-24): Salesforce blue leads, the cloud
    // colours accent. Controls 8px, cards 12px, panels 16px; hairline
    // borders, flat surfaces. The type scale is documented in main.css.
    // Ramps live in main.css: blueprint (the brand ramp), glow (an alias of
    // it) and ink (the cool neutral).
    colors: {
      primary: 'blueprint',
      secondary: 'glow',
      neutral: 'ink'
    },

    // ---- Primitives -------------------------------------------------------
    // 8px buttons, hairline borders, quick colour changes. Hover tints.
    button: {
      slots: {
        base: 'rounded-md font-semibold transition-[background-color,color,box-shadow] duration-150 ease-out motion-reduce:transition-none'
      },
      variants: {
        size: {
          xs: { base: 'h-7 px-2.5 text-xs' },
          sm: { base: 'h-8 px-3 text-sm' },
          md: { base: 'h-9 px-3.5 text-sm' },
          lg: { base: 'h-10 px-4 text-sm' },
          xl: { base: 'h-11 px-5 text-base' }
        }
      },
      compoundVariants: [
        {
          color: 'primary',
          variant: 'solid',
          class: 'bg-(--signal) text-white hover:bg-blueprint-600 active:bg-blueprint-700 dark:text-white dark:hover:bg-blueprint-500'
        },
        {
          color: 'neutral',
          variant: 'outline',
          class: 'bg-(--card) text-(--signal) ring-1 ring-inset ring-(--line) hover:bg-(--ice) hover:ring-(--signal)/40'
        },
        {
          color: 'neutral',
          variant: 'solid',
          class: 'bg-(--ink) text-(--paper) hover:bg-(--ink)/85'
        },
        {
          color: 'primary',
          variant: 'outline',
          class: 'text-(--signal) ring-1 ring-inset ring-(--signal)/40 hover:bg-(--signal)/8'
        },
        {
          color: 'primary',
          variant: 'soft',
          class: 'bg-(--signal)/10 text-(--signal) hover:bg-(--signal)/16'
        },
        {
          color: 'neutral',
          variant: 'ghost',
          class: 'text-(--ink2) hover:bg-(--ice)/70 hover:text-(--ink)'
        }
      ]
    },
    badge: {
      slots: {
        base: 'rounded-full font-bold uppercase tracking-[.08em] text-[0.6875rem]'
      }
    },
    card: {
      slots: {
        root: 'rounded-xl border border-(--line) bg-(--card) ring-0 shadow-none divide-y divide-(--line)',
        header: 'px-5 py-4',
        body: 'px-5 py-5',
        footer: 'px-5 py-4'
      }
    },
    input: {
      slots: {
        base: 'rounded-md bg-(--card) ring-1 ring-(--line) focus-visible:ring-2 focus-visible:ring-(--signal)'
      }
    },
    textarea: {
      slots: {
        base: 'rounded-md bg-(--card) ring-1 ring-(--line) focus-visible:ring-2 focus-visible:ring-(--signal)'
      }
    },
    select: {
      slots: {
        base: 'rounded-md bg-(--card) ring-1 ring-(--line)',
        content: 'rounded-lg ring-1 ring-(--line) shadow-(--soft)'
      }
    },
    selectMenu: {
      slots: {
        base: 'rounded-md bg-(--card) ring-1 ring-(--line)',
        content: 'rounded-lg ring-1 ring-(--line) shadow-(--soft)'
      }
    },
    dropdownMenu: {
      slots: {
        content: 'rounded-lg p-1 ring-1 ring-(--line) bg-(--card) shadow-(--soft)',
        item: 'rounded-md',
        label: 'text-xs font-bold uppercase tracking-[.08em] text-(--label)'
      }
    },
    formField: {
      slots: {
        label: 'text-sm font-semibold text-(--ink)',
        help: 'text-(--ink2)'
      }
    },
    tabs: {
      slots: {
        list: 'rounded-lg bg-(--paper2) p-1',
        trigger: 'rounded-md font-semibold data-[state=active]:bg-(--card) data-[state=active]:text-(--ink) data-[state=active]:shadow-xs',
        indicator: 'hidden'
      }
    },
    modal: {
      slots: {
        content: 'rounded-2xl ring-1 ring-(--line) bg-(--card) shadow-(--soft)',
        header: 'border-b border-(--line)'
      }
    },
    slideover: {
      slots: {
        content: 'ring-0 border-l border-(--line) bg-(--paper)'
      }
    },
    accordion: {
      slots: {
        item: 'border-b border-(--line) last:border-b-0',
        trigger: 'font-semibold text-(--ink)'
      }
    },
    progress: {
      slots: {
        base: 'rounded-full h-1.5 bg-(--line)',
        indicator: 'rounded-full bg-(--signal)'
      }
    },
    alert: {
      slots: {
        root: 'rounded-xl'
      }
    },
    avatar: {
      slots: {
        root: 'rounded-full'
      }
    },
    skeleton: {
      base: 'rounded-md bg-(--paper2)'
    },
    tooltip: {
      slots: {
        content: 'rounded-md bg-(--ink) text-(--paper) text-xs font-medium ring-0'
      }
    },
    kbd: {
      base: 'rounded-md'
    },

    // ---- Chrome -----------------------------------------------------------
    header: {
      slots: {
        root: 'h-(--ui-header-height) bg-(--card)/95 backdrop-blur border-b border-(--line)',
        container: 'max-w-(--ui-container)',
        content: 'bg-(--paper)'
      }
    },
    footer: {
      slots: {
        root: 'bg-(--navy) text-white/80'
      }
    },
    navigationMenu: {
      slots: {
        link: 'font-semibold rounded-md'
      }
    },

    // ---- Page blocks ------------------------------------------------------
    pageHeader: {
      slots: {
        root: 'border-b-0 pt-2 pb-6',
        headline: 'mb-2 text-xs font-bold uppercase tracking-[.08em] text-(--signal)',
        title: 'text-[2rem] sm:text-[2.75rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-(--ink)',
        description: 'text-[1.0625rem] sm:text-lg leading-[1.6] text-(--ink2)'
      }
    },
    pageSection: {
      slots: {
        headline: 'text-xs font-bold uppercase tracking-[.08em] text-(--signal)',
        title: 'text-2xl sm:text-[2rem] leading-[1.2] font-bold tracking-[-0.02em] text-(--ink)',
        description: 'text-[1.0625rem] sm:text-lg leading-[1.6] text-(--ink2)'
      }
    },
    pageCard: {
      slots: {
        root: 'rounded-xl',
        leadingIcon: 'size-5 shrink-0 text-(--signal)',
        title: 'text-lg font-bold tracking-[-0.01em] text-(--ink)',
        description: 'text-sm leading-normal text-(--ink2)'
      },
      variants: {
        variant: {
          outline: { root: 'bg-(--card) ring-0 border border-(--line)' },
          subtle: { root: 'bg-(--card) ring-0 border border-(--line)' }
        }
      }
    },

    // ---- Docs -------------------------------------------------------------
    contentNavigation: {
      slots: {
        trigger: 'font-semibold text-(--ink)',
        link: 'text-sm rounded-md before:rounded-md',
        listWithChildren: 'ms-4 border-s border-(--line)'
      },
      variants: {
        active: {
          true: { link: 'text-(--signal) font-semibold before:bg-(--ice)' }
        }
      }
    },
    contentToc: {
      slots: {
        root: 'lg:mx-0 lg:px-0 lg:backdrop-blur-none lg:max-h-none lg:overflow-visible bg-transparent',
        container: 'lg:pt-2 lg:pb-2 border-0',
        trigger: 'text-xs font-semibold text-(--ink2)',
        link: 'py-[0.2rem]'
      }
    },
    contentSurround: {
      slots: {
        link: 'rounded-xl border border-(--line) bg-(--card) hover:bg-(--card) hover:border-(--signal)/50 transition-colors duration-150 motion-reduce:transition-none px-5 py-5',
        linkLeading: 'rounded-md bg-(--ice) ring-0 group-hover:bg-(--signal)',
        linkLeadingIcon: 'text-(--signal) group-hover:text-white'
      }
    },
    contentSearch: {
      slots: {
        modal: 'rounded-2xl ring-1 ring-(--line) shadow-xl'
      }
    },

    // ---- Prose (lesson bodies) ---------------------------------------------
    prose: {
      h1: { slots: { base: 'font-extrabold tracking-[-0.025em]' } },
      h2: { slots: { base: 'text-[1.5rem] sm:text-[1.8rem] font-extrabold tracking-[-0.02em] mt-14' } },
      h3: { slots: { base: 'text-[1.25rem] font-bold tracking-[-0.01em] mt-9' } },
      // Reading text: 18px on phones, 19px from tablet up, 1.75 leading — a
      // comfortable long-form column, larger than the surrounding UI.
      // Lists follow the paragraphs; table cells stay a touch smaller.
      p: { base: 'text-[1.125rem] sm:text-[1.1875rem] leading-[1.75] text-(--ink)' },
      li: { base: 'text-[1.125rem] sm:text-[1.1875rem] leading-[1.75]' },
      td: { base: 'text-[0.9375rem] border-(--line) first:border-s-0 last:border-e-0' },
      a: { base: 'border-(--signal)/30' },
      code: {
        variants: {
          color: {
            neutral: 'rounded-md border border-(--line) bg-(--ice) text-(--ink)'
          }
        }
      },
      pre: {
        slots: {
          root: 'my-6',
          base: 'rounded-xl border border-(--line) bg-[#07122A] text-[#DDEBFA]',
          header: 'rounded-t-xl border border-b-0 border-(--line) bg-(--ice) font-mono text-xs'
        }
      },
      table: {
        slots: {
          root: 'rounded-xl border border-(--line)',
          base: ''
        }
      },
      th: { base: 'bg-(--paper) text-xs font-bold uppercase tracking-[.06em] text-(--ink) border-(--line) first:border-s-0 border-t-0 last:border-e-0' },
      blockquote: { base: 'rounded-e-md border-s-2 border-(--signal) bg-(--ice) not-italic ps-4 py-2 pe-3 text-(--ink)' },
      callout: {
        slots: {
          base: 'rounded-xl border'
        }
      }
    }
  },
  seo: {
    siteName: 'CRM Analytics Academy'
  },
  header: {
    title: '',
    to: '/',
    logo: {
      alt: '',
      light: '',
      dark: ''
    },
    search: true,
    colorMode: true,
    links: [{
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/imswarnil/CRM-Analytics-Academy',
      'target': '_blank',
      'aria-label': 'GitHub'
    }]
  },
  footer: {
    credits: `© ${new Date().getFullYear()} CRM Analytics Academy`,
    colorMode: false,
    links: [{
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/imswarnil/CRM-Analytics-Academy',
      'target': '_blank',
      'aria-label': 'CRM Analytics Academy on GitHub'
    }, {
      'icon': 'i-simple-icons-youtube',
      'to': 'https://www.youtube.com/@crmanalyticsacademy',
      'target': '_blank',
      'aria-label': 'CRM Analytics Academy on YouTube'
    }]
  },
  toc: {
    title: 'Table of Contents',
    bottom: {
      title: 'Community',
      edit: 'https://github.com/imswarnil/CRM-Analytics-Academy/edit/main/content',
      links: [{
        icon: 'i-simple-icons-youtube',
        label: 'Watch on YouTube',
        to: 'https://www.youtube.com/@crmanalyticsacademy',
        target: '_blank'
      }, {
        icon: 'i-lucide-star',
        label: 'Star on GitHub',
        to: 'https://github.com/imswarnil/CRM-Analytics-Academy',
        target: '_blank'
      }]
    }
  }
})
