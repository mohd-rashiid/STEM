'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [2651],
  {
    12651: (e, t, n) => {
      n.r(t), n.d(t, { default: () => m });
      var s = n(65043),
        i = n(79456),
        c = n(73216),
        r = n(34535),
        a = n(19252),
        l = n(97334),
        o = n(22590),
        u = n(13877),
        x = n(31983),
        f = n(13909),
        h = n(30743),
        d = n(70579);
      const g = (0, r.Ay)('div')((e) => {
        let { theme: t } = e;
        return {
          maxWidth: 480,
          margin: 'auto',
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          flexDirection: 'column',
          padding: t.spacing(12, 0),
        };
      });
      function m() {
        const e = (0, i.wA)(),
          t = (0, c.Zp)(),
          { isSuccess: n, token: r } = (0, u.Nm)(f.xV);
        return (
          (0, s.useEffect)(() => {
            const n = { dispatch: e, navigate: t };
            e((0, x.PZ)(n));
          }, [e, t]),
          (0, s.useEffect)(() => {
            n && !r && (t(o.f.public.home), sessionStorage.clear());
          }, [n, r, t]),
          (0, d.jsxs)(d.Fragment, {
            children: [
              (0, d.jsx)(h.t, { title: 'Logout' }),
              (0, d.jsx)(a.A, {
                children: (0, d.jsx)(g, {
                  sx: { textAlign: 'center', alignItems: 'center' },
                  children: (0, d.jsx)(l.A, { color: 'warning' }),
                }),
              }),
            ],
          })
        );
      }
    },
  },
]);
//# sourceMappingURL=2651.29cc2e70.chunk.js.map
