'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [7254],
  {
    14934: (t, e, n) => {
      n.d(e, { A: () => x });
      var s = n(92314),
        i = n(55263),
        r = n(26240),
        a = n(11328),
        c = n(90761),
        h = n(99302),
        o = n(28343),
        u = n(97216),
        d = n(70579);
      function x() {
        const t = (0, r.A)(),
          e = (0, a.o)(o.E.H_DESKTOP);
        return (0, d.jsxs)(s.A, {
          children: [
            (0, d.jsx)(i.A, {
              sx: {
                justifyContent: 'space-between',
                height: { xs: o.E.H_MOBILE, md: o.E.H_DESKTOP },
                transition: t.transitions.create(['height'], {
                  easing: t.transitions.easing.easeInOut,
                  duration: t.transitions.duration.shorter,
                }),
                ...(e && {
                  ...(0, c.Vz)({ color: t.palette.background.default }),
                  height: { md: o.E.H_DESKTOP_OFFSET },
                }),
              },
              children: (0, d.jsx)(h.A, {}),
            }),
            e && (0, d.jsx)(u.A, {}),
          ],
        });
      }
    },
    37254: (t, e, n) => {
      n.r(e), n.d(e, { default: () => c });
      var s = n(74600),
        i = n(19252),
        r = n(14934),
        a = n(70579);
      function c(t) {
        let { children: e, isInner: n } = t;
        return (0, a.jsxs)(a.Fragment, {
          children: [
            !n && (0, a.jsx)(r.A, {}),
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
                children: e,
              }),
            }),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=7254.26697c0e.chunk.js.map
