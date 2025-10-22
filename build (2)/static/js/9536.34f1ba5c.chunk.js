'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [9536, 7254],
  {
    14934: (e, n, s) => {
      s.d(n, { A: () => x });
      var r = s(92314),
        i = s(55263),
        t = s(26240),
        a = s(11328),
        o = s(90761),
        c = s(99302),
        d = s(28343),
        h = s(97216),
        l = s(70579);
      function x() {
        const e = (0, t.A)(),
          n = (0, a.o)(d.E.H_DESKTOP);
        return (0, l.jsxs)(r.A, {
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
    37254: (e, n, s) => {
      s.r(n), s.d(n, { default: () => o });
      var r = s(74600),
        i = s(19252),
        t = s(14934),
        a = s(70579);
      function o(e) {
        let { children: n, isInner: s } = e;
        return (0, a.jsxs)(a.Fragment, {
          children: [
            !s && (0, a.jsx)(t.A, {}),
            (0, a.jsx)(i.A, {
              component: 'main',
              children: (0, a.jsx)(r.A, {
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
    69536: (e, n, s) => {
      s.r(n), s.d(n, { default: () => a });
      var r = s(30743),
        i = s(35366),
        t = s(70579);
      function a(e) {
        let { isInner: n } = e;
        return (0, t.jsxs)(t.Fragment, {
          children: [
            (0, t.jsx)(r.t, { title: '404 Page Not Found!' }),
            (0, t.jsx)(i.nK, { isInner: !0 }),
          ],
        });
      }
    },
    35366: (e, n, s) => {
      s.d(n, { nK: () => j, vd: () => x, xr: () => m });
      var r = s(17815),
        i = s(49633),
        t = s(94496),
        a = s(22590),
        o = s(65381),
        c = s(37254),
        d = s(27855),
        h = s(43468),
        l = s(70579);
      function x() {
        return (0, l.jsx)(c.default, {
          children: (0, l.jsxs)(h.qH, {
            children: [
              (0, l.jsx)(r.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(t.A, {
                  variant: 'h3',
                  sx: { mb: 2 },
                  children: 'No permission',
                }),
              }),
              (0, l.jsx)(r.m.div, {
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
              (0, l.jsx)(r.m.div, {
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
              (0, l.jsx)(r.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(t.A, {
                  variant: 'h3',
                  sx: { mb: 2 },
                  children: '500 Internal Server Error',
                }),
              }),
              (0, l.jsx)(r.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(t.A, {
                  sx: { color: 'text.secondary' },
                  children: 'There was an error, please try again later.',
                }),
              }),
              (0, l.jsx)(r.m.div, {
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
              (0, l.jsx)(r.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(t.A, {
                  variant: 'h3',
                  sx: { mb: 2 },
                  children: 'Sorry, Page Not Found!',
                }),
              }),
              (0, l.jsx)(r.m.div, {
                variants: (0, h.se)().in,
                children: (0, l.jsx)(t.A, {
                  sx: { color: 'text.secondary' },
                  children:
                    'Sorry, we couldn\u2019t find the page you\u2019re looking for. Perhaps you\u2019ve mistyped the URL? Be sure to check your spelling.',
                }),
              }),
              (0, l.jsx)(r.m.div, {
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
//# sourceMappingURL=9536.34f1ba5c.chunk.js.map
