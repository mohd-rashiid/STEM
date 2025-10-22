'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [9890],
  {
    69885: (e, t, i) => {
      i.d(t, { A: () => S });
      var o = i(35475),
        n = i(65043),
        r = i(79456),
        s = i(19252),
        l = i(68903),
        a = i(96446),
        d = i(94496),
        c = i(71062),
        x = i(30681),
        h = i(26353),
        m = i(36591),
        p = i(74600),
        g = i(63108),
        u = i(91542),
        b = i(35868),
        f = i(58571),
        v = i(57913),
        j = i(96028),
        y = i(22459),
        A = i(96997),
        w = i(55900),
        k = i(34174),
        C = i(70579);
      const S = () => {
        const { isMobile: e } = (0, w.Y0)(),
          t = (0, r.wA)(),
          { settingsDetails: i } = (0, r.d4)((e) => {
            var t;
            return {
              settingsDetails:
                null === (t = e.settings.settingsDetails) || void 0 === t ? void 0 : t.settings,
            };
          }),
          S = null === i || void 0 === i ? void 0 : i.social_links;
        (0, n.useEffect)(() => {
          t((0, g.MB)({ dispatch: t }));
        }, [t]);
        const F = [
            { itemName: 'Course', link: '/robotics-ai-course' },
            { itemName: 'STEM Aptitude Test', link: '/stem-exam' },
            { itemName: 'STEM & Tinkering LAB', link: '/robotics-atl-tinkering-lab' },
            { itemName: 'STEM Facilitator', link: '/robotics-trainer ' },
          ],
          N = [
            { itemName: 'About Us', link: '/aboutUs' },
            { itemName: 'Contact Us', link: '/contactUs' },
            { itemName: 'Terms & Conditions', link: '/terms&condition' },
            { itemName: 'Privacy & Policy', link: '/privacy&policy' },
          ];
        return (0, C.jsx)(C.Fragment, {
          children: e
            ? (0, C.jsxs)(C.Fragment, {
                children: [' ', (0, C.jsx)(k.A, { company: F, quick: N }), ' '],
              })
            : (0, C.jsxs)(C.Fragment, {
                children: [
                  (0, C.jsx)('footer', {
                    style: {
                      backgroundColor: '#1A1A1A',
                      padding: '20px 0',
                      color: '#FFF',
                      border: '1px solid #212121',
                    },
                    children: (0, C.jsx)(s.A, {
                      maxWidth: 'xl',
                      children: (0, C.jsxs)(l.Ay, {
                        container: !0,
                        spacing: 3,
                        children: [
                          (0, C.jsx)(l.Ay, {
                            item: !0,
                            xs: 12,
                            md: 6,
                            children: (0, C.jsx)(l.Ay, {
                              item: !0,
                              className: '',
                              children: (0, C.jsxs)(a.A, {
                                width: 200,
                                children: [
                                  (0, C.jsx)('img', {
                                    className: 'footerlogo',
                                    src: '/assets/logo-black.png',
                                    alt: 'Logo',
                                    style: {
                                      height: '80px',
                                      width: '300px',
                                      objectFit: 'contain',
                                      marginLeft: -13,
                                    },
                                  }),
                                  (0, C.jsxs)('ul', {
                                    style: { paddingLeft: '0px' },
                                    children: [
                                      (0, C.jsx)('br', {}),
                                      (0, C.jsxs)(d.A, {
                                        sx: { color: '#d9cbcb' },
                                        children: [
                                          (0, C.jsx)('a', {
                                            style: { color: '#d9cbcb', textDecoration: 'none' },
                                            href: 'tel:9400 451 133',
                                            children: '+91 9400 451 133',
                                          }),
                                          (0, C.jsx)('br', {}),
                                          (0, C.jsx)('a', {
                                            target: '_blank',
                                            href: 'mailto:contact@stem-xpert.com',
                                            style: { color: '#d9cbcb', textDecoration: 'none' },
                                            rel: 'noreferrer',
                                            children: 'contact@stem-xpert.com',
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          }),
                          (0, C.jsx)(l.Ay, {
                            item: !0,
                            xs: 12,
                            md: 2,
                            children: (0, C.jsx)('ul', {
                              style: {
                                listStyleType: 'none',
                                padding: 0,
                                lineHeight: '30px',
                                margin: 0,
                              },
                              children: (0, C.jsxs)(c.A, {
                                dense: !0,
                                sx: { fontSize: 18, fontWeight: 600 },
                                children: [
                                  (0, C.jsx)(d.A, {
                                    sx: {
                                      color: '#FFF',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'flex-start',
                                      paddingBottom: '25px',
                                      marginLeft: 2,
                                    },
                                    children: 'Company',
                                  }),
                                  null === F || void 0 === F
                                    ? void 0
                                    : F.map((e, t) =>
                                        (0, C.jsx)(
                                          o.N_,
                                          {
                                            style: { textDecoration: 'none' },
                                            to: null === e || void 0 === e ? void 0 : e.link,
                                            children: (0, C.jsx)(x.Ay, {
                                              sx: {
                                                display: 'flex',
                                                alignItems: 'flex-start',
                                                justifyContent: 'flex-start',
                                                paddingBottom: '13px',
                                              },
                                              children: (0, C.jsx)(h.A, {
                                                className: 'footer-item',
                                                sx: { color: '#d9cbcb' },
                                                primary:
                                                  null === e || void 0 === e ? void 0 : e.itemName,
                                              }),
                                            }),
                                          },
                                          t
                                        )
                                      ),
                                ],
                              }),
                            }),
                          }),
                          (0, C.jsx)(l.Ay, {
                            item: !0,
                            xs: 12,
                            md: 2,
                            children: (0, C.jsx)('ul', {
                              style: {
                                listStyleType: 'none',
                                padding: 0,
                                lineHeight: '30px',
                                margin: 0,
                              },
                              children: (0, C.jsxs)(c.A, {
                                dense: !0,
                                sx: { fontSize: 18, fontWeight: 600 },
                                children: [
                                  (0, C.jsx)(d.A, {
                                    sx: {
                                      color: '#FFF',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'flex-start',
                                      paddingBottom: '25px',
                                      marginLeft: 2,
                                    },
                                    children: 'Quick Links',
                                  }),
                                  null === N || void 0 === N
                                    ? void 0
                                    : N.map((e, t) =>
                                        (0, C.jsx)(
                                          o.N_,
                                          {
                                            style: { textDecoration: 'none' },
                                            to: null === e || void 0 === e ? void 0 : e.link,
                                            children: (0, C.jsx)(x.Ay, {
                                              sx: {
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                paddingBottom: '13px',
                                              },
                                              children: (0, C.jsx)(h.A, {
                                                className: 'footer-item',
                                                sx: { color: '#d9cbcb' },
                                                primary:
                                                  null === e || void 0 === e ? void 0 : e.itemName,
                                              }),
                                            }),
                                          },
                                          t
                                        )
                                      ),
                                ],
                              }),
                            }),
                          }),
                          (0, C.jsxs)(l.Ay, {
                            item: !0,
                            xs: 12,
                            md: 2,
                            children: [
                              (0, C.jsx)(d.A, {
                                sx: {
                                  marginTop: 1,
                                  color: '#FFF',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'flex-start',
                                  paddingBottom: '30px',
                                },
                                children: 'Follow Us!',
                              }),
                              (0, C.jsxs)(a.A, {
                                columnGap: 1.7,
                                rowGap: 2,
                                display: 'grid',
                                gridTemplateColumns: {
                                  xs: 'repeat(4, 1fr)',
                                  sm: 'repeat(4, 1fr)',
                                  md: 'repeat(4, 1fr)',
                                  lg: 'repeat(5, 1fr)',
                                },
                                children: [
                                  (null === S || void 0 === S ? void 0 : S.whatsapp_chanel) &&
                                    (0, C.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.whatsapp_chanel,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, C.jsx)(m.A, {
                                        component: 'img',
                                        src: f,
                                        alt: 'whatsapp',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.instagram) &&
                                    (0, C.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.instagram,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, C.jsx)(m.A, {
                                        component: 'img',
                                        src: A,
                                        alt: 'instagram',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.facebook) &&
                                    (0, C.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.facebook,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, C.jsx)(m.A, {
                                        component: 'img',
                                        src: v,
                                        alt: 'facebook',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.youtube) &&
                                    (0, C.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.youtube,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, C.jsx)(m.A, {
                                        component: 'img',
                                        src: u,
                                        alt: 'youtube',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.telegram) &&
                                    (0, C.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.telegram,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, C.jsx)(m.A, {
                                        component: 'img',
                                        src: j,
                                        alt: 'telegram',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.x) &&
                                    (0, C.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.x,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, C.jsx)(m.A, {
                                        component: 'img',
                                        src: b,
                                        alt: 'x',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                  (null === S || void 0 === S ? void 0 : S.linkedIn) &&
                                    (0, C.jsx)('a', {
                                      href: null === S || void 0 === S ? void 0 : S.linkedIn,
                                      target: '_blank',
                                      style: { textDecoration: 'none', color: '#d9cbcb' },
                                      rel: 'noreferrer',
                                      children: (0, C.jsx)(m.A, {
                                        component: 'img',
                                        src: y,
                                        alt: 'linkedin',
                                        sx: { width: 20, height: 20, mb: 1 },
                                      }),
                                    }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                  (0, C.jsx)(p.A, {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 2,
                    sx: { backgroundColor: '#1A1A1A' },
                    children: (0, C.jsxs)(d.A, {
                      className: 'footer-copyrights',
                      children: [
                        (0, C.jsxs)('span', {
                          style: { color: '#767676' },
                          children: ['\xa9 ', new Date().getFullYear()],
                        }),
                        (0, C.jsxs)('a', {
                          href: 'https://www.STEM-xpert.com',
                          target: '_blank',
                          rel: 'noopener noreferrer',
                          style: {
                            color: '#A9A9A9',
                            textDecoration: 'none',
                            marginLeft: 4,
                            marginRight: 4,
                          },
                          children: [' ', 'www.STEM-xpert.com'],
                        }),
                        ' ',
                        (0, C.jsx)('span', {
                          style: { color: '#767676' },
                          children: 'All rights reserved. Powered by',
                        }),
                        ' ',
                        (0, C.jsxs)('a', {
                          href: 'https://STEM-xpert.com/',
                          style: { textDecoration: 'none', color: '#2B70F5' },
                          children: [' ', 'STEM-Xpert'],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
        });
      };
    },
    39254: (e, t, i) => {
      i.r(t), i.d(t, { default: () => V });
      var o = i(65043),
        n = i(13877),
        r = i(13909),
        s = i(30743),
        l = i(69885),
        a = i(17815),
        d = i(96446),
        c = i(88446),
        x = i(74600),
        h = i(94496),
        m = i(26240),
        p = i(90310),
        g = i(68903),
        u = i(49633),
        b = i(19252),
        f = i(98587),
        v = i(58168),
        j = i(58387),
        y = i(98610),
        A = i(72949),
        w = i(6803),
        k = i(98206),
        C = i(19586),
        S = i(34535),
        F = i(61475),
        N = i(70579);
      const D = [
          'children',
          'className',
          'color',
          'component',
          'disabled',
          'disableFocusRipple',
          'focusVisibleClassName',
          'size',
          'variant',
        ],
        T = (0, S.Ay)(A.A, {
          name: 'MuiFab',
          slot: 'Root',
          shouldForwardProp: (e) => (0, F.A)(e) || 'classes' === e,
          overridesResolver: (e, t) => {
            const { ownerState: i } = e;
            return [
              t.root,
              t[i.variant],
              t[`size${(0, w.A)(i.size)}`],
              'inherit' === i.color && t.colorInherit,
              t[(0, w.A)(i.size)],
              t[i.color],
            ];
          },
        })(
          (e) => {
            let { theme: t, ownerState: i } = e;
            var o, n;
            return (0, v.A)(
              {},
              t.typography.button,
              {
                minHeight: 36,
                transition: t.transitions.create(
                  ['background-color', 'box-shadow', 'border-color'],
                  { duration: t.transitions.duration.short }
                ),
                borderRadius: '50%',
                padding: 0,
                minWidth: 0,
                width: 56,
                height: 56,
                zIndex: (t.vars || t).zIndex.fab,
                boxShadow: (t.vars || t).shadows[6],
                '&:active': { boxShadow: (t.vars || t).shadows[12] },
                color: t.vars
                  ? t.vars.palette.text.primary
                  : null == (o = (n = t.palette).getContrastText)
                    ? void 0
                    : o.call(n, t.palette.grey[300]),
                backgroundColor: (t.vars || t).palette.grey[300],
                '&:hover': {
                  backgroundColor: (t.vars || t).palette.grey.A100,
                  '@media (hover: none)': { backgroundColor: (t.vars || t).palette.grey[300] },
                  textDecoration: 'none',
                },
                [`&.${C.A.focusVisible}`]: { boxShadow: (t.vars || t).shadows[6] },
              },
              'small' === i.size && { width: 40, height: 40 },
              'medium' === i.size && { width: 48, height: 48 },
              'extended' === i.variant && {
                borderRadius: 24,
                padding: '0 16px',
                width: 'auto',
                minHeight: 'auto',
                minWidth: 48,
                height: 48,
              },
              'extended' === i.variant &&
                'small' === i.size && {
                  width: 'auto',
                  padding: '0 8px',
                  borderRadius: 17,
                  minWidth: 34,
                  height: 34,
                },
              'extended' === i.variant &&
                'medium' === i.size && {
                  width: 'auto',
                  padding: '0 16px',
                  borderRadius: 20,
                  minWidth: 40,
                  height: 40,
                },
              'inherit' === i.color && { color: 'inherit' }
            );
          },
          (e) => {
            let { theme: t, ownerState: i } = e;
            return (0, v.A)(
              {},
              'inherit' !== i.color &&
                'default' !== i.color &&
                null != (t.vars || t).palette[i.color] && {
                  color: (t.vars || t).palette[i.color].contrastText,
                  backgroundColor: (t.vars || t).palette[i.color].main,
                  '&:hover': {
                    backgroundColor: (t.vars || t).palette[i.color].dark,
                    '@media (hover: none)': {
                      backgroundColor: (t.vars || t).palette[i.color].main,
                    },
                  },
                }
            );
          },
          (e) => {
            let { theme: t } = e;
            return {
              [`&.${C.A.disabled}`]: {
                color: (t.vars || t).palette.action.disabled,
                boxShadow: (t.vars || t).shadows[0],
                backgroundColor: (t.vars || t).palette.action.disabledBackground,
              },
            };
          }
        ),
        _ = o.forwardRef(function (e, t) {
          const i = (0, k.b)({ props: e, name: 'MuiFab' }),
            {
              children: o,
              className: n,
              color: r = 'default',
              component: s = 'button',
              disabled: l = !1,
              disableFocusRipple: a = !1,
              focusVisibleClassName: d,
              size: c = 'large',
              variant: x = 'circular',
            } = i,
            h = (0, f.A)(i, D),
            m = (0, v.A)({}, i, {
              color: r,
              component: s,
              disabled: l,
              disableFocusRipple: a,
              size: c,
              variant: x,
            }),
            p = ((e) => {
              const { color: t, variant: i, classes: o, size: n } = e,
                r = {
                  root: ['root', i, `size${(0, w.A)(n)}`, 'inherit' === t ? 'colorInherit' : t],
                },
                s = (0, y.A)(r, C.C, o);
              return (0, v.A)({}, o, s);
            })(m);
          return (0, N.jsx)(
            T,
            (0, v.A)(
              {
                className: (0, j.A)(p.root, n),
                component: s,
                disabled: l,
                focusRipple: !a,
                focusVisibleClassName: (0, j.A)(p.focusVisible, d),
                ownerState: m,
                ref: t,
              },
              h,
              { classes: p, children: o }
            )
          );
        });
      var R = i(67132),
        z = i(22590),
        I = i(65381),
        W = i(90761);
      const M = i.p + 'static/media/Landing.ef632695f268c4fdd7aa.jpeg';
      var E = i(99302),
        L = i(43468);
      const B = [
        {
          title: 'Register as Partner',
          description: 'India\u2018s biggest STEM provider solutions Powered by STEM-Xpert',
          buttons: [
            { link: z.f.auth.partner_registration, text: 'Register ', theme: 'warning' },
            {
              link: z.f.public.partner_login,
              text: 'Login',
              theme: '#rgba(0, 0, 0, 0) !important',
            },
          ],
        },
        {
          title: 'Register as a School',
          description: 'Register your educational institution with our STEM system.',
          buttons: [
            { link: z.f.auth.school_registration, text: 'Register', theme: 'warning' },
            { link: z.f.public.school_login, text: 'Login', theme: 'transparent' },
          ],
        },
      ];
      function H() {
        const e = (0, m.A)(),
          t = (0, R.rd)();
        return (0, N.jsxs)(d.A, {
          sx: {
            ...(0, W.ab)({ color: (0, p.X4)(e.palette.grey[900], 0), imgUrl: M }),
            height: { md: '100vh' },
            py: { xs: 2, md: 0 },
            overflow: 'hidden',
            backgroundSize: 'cover',
          },
          children: [
            (0, N.jsxs)(g.Ay, {
              container: !0,
              spacing: 2,
              alignItems: 'center',
              justifyContent: 'space-between',
              children: [
                (0, N.jsx)(g.Ay, {
                  item: !0,
                  children: (0, N.jsx)(E.A, {
                    color: 'light',
                    sx: { zIndex: 9, m: { xs: 2, md: 5 } },
                  }),
                }),
                (0, N.jsx)(g.Ay, {
                  item: !0,
                  sx: { m: { xs: 2, md: 5 } },
                  children: (0, N.jsx)(c.A, {
                    href: z.f.public.admin_login,
                    component: I.W,
                    children: (0, N.jsx)(u.A, {
                      sx: {
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '100px',
                        padding: '7px 25px',
                        color: 'white',
                        textDecoration: 'none',
                      },
                      children: 'Log in',
                    }),
                  }),
                }),
              ],
            }),
            (0, N.jsx)(g.Ay, {
              children: (0, N.jsx)(x.A, {
                children: (0, N.jsx)(b.A, {
                  component: L.qH,
                  sx: { display: 'flex', flexDirection: 'row', justifyContent: 'center' },
                  children: (0, N.jsxs)(d.A, {
                    sx: { marginTop: '2.5rem', textAlign: { xs: 'center', md: 'center' } },
                    children: [
                      (0, N.jsx)(P, {
                        text: 'STEM-XPERT',
                        sx: { color: 'common.white', fontWeight: '500', fontSize: '58px' },
                        variants: (0, L.Sk)().inRight,
                      }),
                      (0, N.jsx)('br', {}),
                      (0, N.jsxs)(x.A, {
                        spacing: 2,
                        display: 'inline-flex',
                        direction: 'row',
                        sx: { color: 'common.white' },
                        children: [
                          (0, N.jsx)(P, { sx: { fontWeight: '500' }, text: 'to' }),
                          (0, N.jsx)(P, { sx: { fontWeight: '500' }, text: 'join' }),
                          (0, N.jsx)(P, { sx: { fontWeight: '500' }, text: 'our' }),
                          (0, N.jsx)(P, { sx: { fontWeight: '500' }, text: 'team' }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            }),
            (0, N.jsx)(b.A, {
              component: L.qH,
              sx: { display: 'flex', flexDirection: 'row', justifyContent: 'space-around' },
              children: (0, N.jsx)(g.Ay, {
                children: (0, N.jsx)(d.A, {
                  children: (0, N.jsx)(x.A, {
                    spacing: { xs: 10, md: 35 },
                    alignItems: { xs: 'center', md: 'center' },
                    justifyContent: 'space-evenly',
                    direction: { xs: 'column', md: 'row' },
                    sx: { mt: '4rem', color: 'common.white' },
                    children: B.map((e) => {
                      var i;
                      return (0, N.jsxs)(
                        x.A,
                        {
                          sx: { maxWidth: 250 },
                          children: [
                            (0, N.jsx)(a.m.div, {
                              variants: (0, L.Sk)().in,
                              children: (0, N.jsx)(h.A, {
                                variant: 'h6',
                                gutterBottom: !0,
                                sx: { fontWeight: '500' },
                                children: e.title,
                              }),
                            }),
                            (0, N.jsx)(a.m.div, {
                              variants: (0, L.Sk)().inRight,
                              children: (0, N.jsx)(h.A, {
                                variant: 'body2',
                                sx: { opacity: 0.7, lineHeight: '26px', fontWeight: '400' },
                                children: e.description,
                              }),
                            }),
                            (0, N.jsx)(x.A, {
                              sx: { flexDirection: 'row' },
                              children:
                                null === e ||
                                void 0 === e ||
                                null === (i = e.buttons) ||
                                void 0 === i
                                  ? void 0
                                  : i.map((e, i) =>
                                      (0, N.jsx)(
                                        a.m.div,
                                        {
                                          variants: (0, L.se)().inLeft,
                                          transition: { mass: 400, stiffness: 400 },
                                          children: (0, N.jsx)(_, {
                                            sx: {
                                              mt: 3,
                                              mr: 3,
                                              py: 1,
                                              px: 3,
                                              boxShadow: 'none',
                                              ...(1 === i && {
                                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                                backgroundColor: 'transparent',
                                                color: 'white',
                                                '&:hover': {
                                                  backgroundColor: 'rgba(145, 158, 171, 0.08)',
                                                },
                                              }),
                                              ...(0 === i && {
                                                backgroundColor: '#F49935',
                                                color: 'white',
                                              }),
                                            },
                                            onClick: () => t.push(e.link),
                                            color: e.theme,
                                            variant: 'extended',
                                            children: null === e || void 0 === e ? void 0 : e.text,
                                          }),
                                        },
                                        i
                                      )
                                    ),
                            }),
                          ],
                        },
                        e.title
                      );
                    }),
                  }),
                }),
              }),
            }),
            (0, N.jsx)(d.A, {
              sx: { display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 7 },
              children: (0, N.jsx)(u.A, {
                onClick: () =>
                  null === t || void 0 === t ? void 0 : t.push(z.f.public.academy_landing),
                variant: 'outlined',
                color: 'info',
                children: 'Academy Home',
              }),
            }),
          ],
        });
      }
      function P(e) {
        let { text: t, variants: i, sx: o, ...n } = e;
        return (0, N.jsx)(d.A, {
          component: a.m.div,
          sx: { typography: 'h1', overflow: 'hidden', display: 'inline-flex', ...o },
          ...n,
          children: t
            .split('')
            .map((e, t) =>
              (0, N.jsx)(a.m.span, { variants: i || (0, L.Sk)().inUp, children: e }, t)
            ),
        });
      }
      function U() {
        return (0, N.jsxs)(N.Fragment, { children: [(0, N.jsx)(H, {}), (0, N.jsx)(l.A, {})] });
      }
      function V() {
        const { token: e } = (0, n.Nm)(r.xV);
        return (
          (0, o.useEffect)(() => {
            e && sessionStorage.clear(e);
          }, [e]),
          (0, N.jsxs)(N.Fragment, {
            children: [(0, N.jsx)(s.t, { title: 'Landing' }), (0, N.jsx)(U, {})],
          })
        );
      }
    },
  },
]);
//# sourceMappingURL=9890.53e7cc00.chunk.js.map
