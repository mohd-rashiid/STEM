'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [4673, 7254],
  {
    14934: (e, n, r) => {
      r.d(n, { A: () => x });
      var s = r(92314),
        i = r(55263),
        t = r(26240),
        a = r(11328),
        o = r(90761),
        c = r(99302),
        d = r(28343),
        h = r(97216),
        l = r(70579);
      function x() {
        const e = (0, t.A)(),
          n = (0, a.o)(d.E.H_DESKTOP);
        return (0, l.jsxs)(s.A, {
          children: [
            (0, l.jsx)(i.A, {
              sx: {
                justifyContent: 'space-between',
                height: { xs: d.E.H_MOBILE, md: d.E.H_DESKTOP },
                transition: e.transitions.create(['height'], {
                  easing: e.transitions.easing.easeInOut,
                  duration: e.transitions.duration.shorter,
                }),
                ...(n && {
                  ...(0, o.Vz)({ color: e.palette.background.default }),
                  height: { md: d.E.H_DESKTOP_OFFSET },
                }),
              },
              children: (0, l.jsx)(c.A, {}),
            }),
            n && (0, l.jsx)(h.A, {}),
          ],
        });
      }
    },
    37254: (e, n, r) => {
      r.r(n), r.d(n, { default: () => o });
      var s = r(74600),
        i = r(19252),
        t = r(14934),
        a = r(70579);
      function o(e) {
        let { children: n, isInner: r } = e;
        return (0, a.jsxs)(a.Fragment, {
          children: [
            !r && (0, a.jsx)(t.A, {}),
            (0, a.jsx)(i.A, {
              component: 'main',
              children: (0, a.jsx)(s.A, {
                sx: {
                  py: 12,
                  m: 'auto',
                  maxWidth: 400,
                  minHeight: '100vh',
                  textAlign: 'center',
                  justifyContent: 'center',
                },
                children: n,
              }),
            }),
          ],
        });
      }
    },
    54673: (e, n, r) => {
      r.r(n), r.d(n, { default: () => a });
      var s = r(49367),
        i = r(35366),
        t = r(70579);
      function a() {
        return (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsx)(s.mg, {
              children: (0, t.jsx)('title', { children: ' 500 Internal Server Error' }),
            }),
            (0, t.jsx)(i.xr, {}),
          ],
        });
      }
    },
    35366: (e, n, r) => {
      r.d(n, { nK: () => j, vd: () => x, xr: () => m });
      var s = r(17815),
        i = r(49633),
        t = r(94496),
        a = r(22590),
        o = r(65381),
        c = r(37254),
        d = r(27855),
        h = r(43468),
        l = r(70579);
      function x() {
        return (0, l.jsx)(c.default, {
          children: (0, l.jsxs)(h.qH, {
            children: [
              (0, l.jsx)(s.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(t.A, {
                  variant: 'h3',
                  sx: { mb: 2 },
                  children: 'No permission',
                }),
              }),
              (0, l.jsx)(s.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsxs)(t.A, {
                  sx: { color: 'text.secondary' },
                  children: [
                    "The page you're trying access has restricted access.",
                    (0, l.jsx)('br', {}),
                    'Please refer to your system administrator',
                  ],
                }),
              }),
              (0, l.jsx)(s.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(d.I9, { sx: { height: 260, my: { xs: 5, sm: 10 } } }),
              }),
              (0, l.jsx)(i.A, {
                component: o.W,
                href: a.f.public.home,
                size: 'large',
                variant: 'contained',
                children: 'Go to Home',
              }),
            ],
          }),
        });
      }
      function m() {
        return (0, l.jsx)(c.default, {
          children: (0, l.jsxs)(h.qH, {
            children: [
              (0, l.jsx)(s.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(t.A, {
                  variant: 'h3',
                  sx: { mb: 2 },
                  children: '500 Internal Server Error',
                }),
              }),
              (0, l.jsx)(s.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(t.A, {
                  sx: { color: 'text.secondary' },
                  children: 'There was an error, please try again later.',
                }),
              }),
              (0, l.jsx)(s.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(d.MG, { sx: { height: 260, my: { xs: 5, sm: 10 } } }),
              }),
              (0, l.jsx)(i.A, {
                component: o.W,
                href: a.f.public.home,
                size: 'large',
                variant: 'contained',
                children: 'Go to Home',
              }),
            ],
          }),
        });
      }
      function j(e) {
        let { isInner: n } = e;
        return (0, l.jsx)(c.default, {
          isInner: !0,
          children: (0, l.jsxs)(h.qH, {
            children: [
              (0, l.jsx)(s.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(t.A, {
                  variant: 'h3',
                  sx: { mb: 2 },
                  children: 'Sorry, Page Not Found!',
                }),
              }),
              (0, l.jsx)(s.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(t.A, {
                  sx: { color: 'text.secondary' },
                  children:
                    'Sorry, we couldn\u2019t find the page you\u2019re looking for. Perhaps you\u2019ve mistyped the URL? Be sure to check your spelling.',
                }),
              }),
              (0, l.jsx)(s.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(d.Tk, { sx: { height: 260, my: { xs: 5, sm: 10 } } }),
              }),
              (0, l.jsx)(i.A, {
                component: o.W,
                href: a.f.public.home,
                size: 'large',
                variant: 'contained',
                children: 'Go to Home',
              }),
            ],
          }),
        });
      }
    },
  },
]);
//# sourceMappingURL=4673.508657da.chunk.js.map
