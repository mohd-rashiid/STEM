'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [8920],
  {
    78920: (e, t, n) => {
      n.r(t), n.d(t, { default: () => o });
      var s = n(96446),
        i = n(12110),
        r = n(14934),
        a = n(70579);
      function o(e) {
        let { children: t } = e;
        return (0, a.jsxs)(a.Fragment, {
          children: [
            (0, a.jsx)(r.A, {}),
            (0, a.jsx)(s.A, {
              component: 'main',
              sx: {
                py: 12,
                display: 'flex',
                minHeight: '100vh',
                textAlign: 'center',
                px: { xs: 2, md: 0 },
                position: 'relative',
                alignItems: 'center',
                justifyContent: 'center',
                '&:before': {
                  width: 1,
                  height: 1,
                  zIndex: -1,
                  content: "''",
                  opacity: 0.24,
                  position: 'absolute',
                  backgroundSize: 'cover',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center center',
                  backgroundImage: 'url(/assets/background/overlay_4.jpg)',
                },
              },
              children: (0, a.jsx)(i.A, { sx: { py: 5, px: 3, maxWidth: 420 }, children: t }),
            }),
          ],
        });
      }
    },
    14934: (e, t, n) => {
      n.d(t, { A: () => l });
      var s = n(92314),
        i = n(55263),
        r = n(26240),
        a = n(11328),
        o = n(90761),
        c = n(99302),
        d = n(28343),
        u = n(97216),
        h = n(70579);
      function l() {
        const e = (0, r.A)(),
          t = (0, a.o)(d.E.H_DESKTOP);
        return (0, h.jsxs)(s.A, {
          children: [
            (0, h.jsx)(i.A, {
              sx: {
                justifyContent: 'space-between',
                height: { xs: d.E.H_MOBILE, md: d.E.H_DESKTOP },
                transition: e.transitions.create(['height'], {
                  easing: e.transitions.easing.easeInOut,
                  duration: e.transitions.duration.shorter,
                }),
                ...(t && {
                  ...(0, o.Vz)({ color: e.palette.background.default }),
                  height: { md: d.E.H_DESKTOP_OFFSET },
                }),
              },
              children: (0, h.jsx)(c.A, {}),
            }),
            t && (0, h.jsx)(u.A, {}),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=8920.172e3706.chunk.js.map
