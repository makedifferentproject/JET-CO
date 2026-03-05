// the routes are sorted alphabetically by name
const routes = [{
  path: '/',
  component: () => import('layouts/MyLayout.vue'),
  children: [
    {
      path: '/aircrafts/:slug',
      component: () => import('pages/AircraftShow.vue'),
      name: 'aircraft_show',
      meta: {
        showNavGoBackButton: true,
        preFect: true
      }
    },
    {
      path: '/companies',
      component: () => import('pages/CompanyList.vue'),
      name: 'companies_list'
    },
    {
      path: '/companies/:slug/:id',
      component: () => import('pages/CompanyShow.vue'),
      name: 'company_show',
      meta: {
        showNavGoBackButton: true
      }
    },
    {
      path: '/map/companies',
      component: () => import('pages/MapCompanies.vue'),
      name: 'map_companies'
    },
    {
      path: '/map/aircrafts',
      component: () => import('pages/MapAircrafts.vue'),
      name: 'map_aircrafts'
    },
    {
      path: '/confirm-email/:id',
      component: () => import('pages/ConfirmEmail.vue'),
      name: 'confirm_email'
    },
    {
      path: '/empty-legs',
      component: () => import('pages/EmptyLegList.vue'),
      name: 'empty_legs'
    },
    {
      path: '/empty-legs/reserve/:id',
      component: () => import('pages/EmptyLegsReserve.vue'),
      name: 'empty_legs_reserve'
    },
    {
      path: 'live-quote/reserve',
      component: () => import('pages/PageLiveQuoteReserve.vue'),
      name: 'live_quote_reserve'
    },
    {
      path: '/live-quote/search',
      component: () => import('pages/PageLiveQuoteResult.vue'),
      name: 'live_quote_result'
    },
    {
      path: '/live-quote/searchtwo',
      component: () => import('pages/PageLiveQuoteResultTwo.vue'),
      name: 'live_quote_result_two'
    },
    {
      path: '/live-quote/searchthree',
      component: () => import('pages/PageLiveQuoteResultThree.vue'),
      name: 'live_quote_result_three'
    },
    {
      path: 'glossary',
      component: () => import('pages/Glossary.vue'),
      name: 'glossary'
    },
    {
      path: '',
      component: () => import('pages/Index.vue'),
      name: 'homepage'
    },
    {
      path: '/pages/:slug',
      component: () => import('pages/PageShow.vue'),
      name: 'page_show'
    },
    {
      path: '/tour/:slug/:id',
      component: () => import('pages/TourShow.vue'),
      name: 'tour_show',
      meta: {
        showNavGoBackButton: true
      }
    },
    {
      path: '/airline/:slug/:id',
      component: () => import('pages/AirlineShow.vue'),
      name: 'airline_show',
      meta: {
        showNavGoBackButton: true
      }
    },
    {
      path: '/user/authenticate',
      component: () => import('pages/UserAuthenticate.vue'),
      name: 'user_authenticate'
    },
    {
      path: '/user/empty-legs/:id',
      component: () => import('pages/UserReservationShow.vue'),
      name: 'user_empty_leg_show'
    },
    {
      path: '/user/favorites',
      component: () => import('pages/UserFavorites.vue'),
      name: 'user_favorites'
    },
    {
      path: '/user/new-password',
      component: () => import('pages/UserNewPassword.vue'),
      name: 'user_new_password'
    },
    {
      path: '/user/profile',
      component: () => import('pages/UserProfile.vue'),
      name: 'user_profile'
    },
    {
      path: '/user/reservations/:id',
      component: () => import('pages/UserReservationShow.vue'),
      name: 'user_reservation_show'
    },
    {
      path: '/user/sign-up',
      component: () => import('pages/UserSignUp.vue'),
      name: 'user_sign_up'
    },
    {
      path: '/user/reservations',
      component: () => import('pages/UserReservations.vue'),
      name: 'user_reservations'
    },

    // STATIC PAGE
    {
      path: '/charter/:slug',
      component: () => import('pages/static/StaticPageCharter.vue'),
      name: 'static_page_charter'
    },
    {
      path: '/charters/:slug',
      component: () => import('pages/static/StaticPageCharters.vue'),
      name: 'static_page_charters'
    },
    {
      path: '/tours/:slug',
      component: () => import('pages/static/StaticPageTour.vue'),
      name: 'static_page_tour'
    },
    {
      path: '/airline/:slug',
      component: () => import('pages/static/StaticPageAirline.vue'),
      name: 'static_page_airline'
    },
    {
      path: '/empty-leg/:slug',
      component: () => import('pages/static/StaticPageEmptyLeg.vue'),
      name: 'static_page_emptyleg'
    },
    {
      path: '/aircraft/:slug',
      component: () => import('pages/static/StaticPageAircraft.vue'),
      name: 'static_page_aircraft'
    }
  ]
}
]

// Always leave this as last one
if (process.env.MODE !== 'ssr') {
  routes.push({
    path: '/:pathMatch(.*)*',
    component: () => import('pages/Error404.vue')
  })
} else {
  routes.push({
    path: '/',
    component: () => import('layouts/WidgetLayout.vue'),
    children: [
      {
        path: '/embed/live-quote/:id/1',
        component: () => import('pages/WidgetLiveQuote.vue'),
        name: 'widget_live_quote'
      },
      {
        path: '/embed/live-quote/:id/2',
        component: () => import('pages/WidgetLiveQuoteResult.vue'),
        name: 'widget_live_quote_result'
      },
      {
        path: '/embed/live-quote/:id/3',
        component: () => import('pages/WidgetLiveQuoteReserve.vue'),
        name: 'widget_live_quote_reserve'
      },
      {
        path: '/embed/empty-legs/:id/1',
        component: () => import('pages/WidgetEmptyLegs.vue'),
        name: 'widget_empty_legs'
      },
      {
        path: '/embed/empty-legs/:id/2/:empty_leg',
        component: () => import('pages/WidgetEmptyLegsReserve.vue'),
        name: 'widget_empty_legs_reserve'
      },
      {
        path: '/embed/:type/:id/*',
        component: () => import('pages/Error404.vue'),
        name: 'fallback_embed'
      }
    ]
  })
}

export default routes
