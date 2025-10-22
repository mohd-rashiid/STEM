'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [3348],
  {
    33348: (e, t, i) => {
      i.r(t), i.d(t, { default: () => j });
      var n = i(68903),
        s = i(74600),
        o = i(94496),
        r = i(88887),
        c = i(65043),
        a = i(96446),
        l = i(88446),
        d = i(22590),
        h = i(65381),
        x = i(34648),
        m = i(21093),
        u = i(26706),
        g = i(29070),
        p = i(70579);
      const f = (0, c.forwardRef)((e, t) => {
        let { disabledLink: i = !1, color: n, sx: s, ...o } = e;
        const r = (0, g.Mp)(),
          c = 'light' === n ? m : x,
          f = (0, p.jsx)(a.A, {
            ref: t,
            component: 'div',
            sx: { width: 130, height: 40, display: 'inline-flex', ...s },
            ...o,
            children: (0, p.jsx)(u.A, { objectFit: 'contain', alt: 'logo', src: c }),
          }),
          j = (0, p.jsx)(a.A, {
            ref: t,
            component: 'div',
            sx: { width: 130, height: 40, display: 'inline-flex', ...s },
            ...o,
            children: (0, p.jsx)(u.A, { objectFit: 'contain', alt: 'logo', src: m }),
          });
        return i
          ? f
          : (0, p.jsx)(l.A, {
              component: h.W,
              href: d.f.public.home,
              sx: { display: 'contents' },
              children: 'light' === r.themeMode ? f : j,
            });
      });
      function j(e) {
        let { children: t, image: i, title: c, userRole: a } = e;
        const l = (0, r.Q)('up', 'md'),
          d = (0, p.jsx)(s.A, {
            sx: { width: 1, mx: 'auto', maxWidth: 580, px: { xs: 2, md: 10 } },
            children: t,
          }),
          h = (0, p.jsx)(n.Ay, {
            container: !0,
            spacing: 2,
            alignItems: 'center',
            justifyContent: 'space-between',
            children: (0, p.jsx)(n.Ay, {
              item: !0,
              children: (0, p.jsx)(f, { color: 'light', sx: { zIndex: 9, m: { xs: 2, md: 5 } } }),
            }),
          }),
          x = (0, p.jsx)(s.A, {
            flexGrow: 0.5,
            spacing: 5,
            alignItems: 'center',
            justifyContent: 'center',
            children: (0, p.jsxs)(s.A, {
              sx: { justifyContent: 'flex-start', paddingLeft: '8rem' },
              children: [
                (0, p.jsx)(o.A, {
                  sx: {
                    maxWidth: 400,
                    fontWeight: '700',
                    textAlign: 'left',
                    color: 'white',
                    fontSize: '42px',
                  },
                  children: 'Hey, Welcome back',
                }),
                'school' === a
                  ? (0, p.jsxs)(o.A, {
                      variant: 'body1',
                      sx: { maxWidth: 400, textAlign: 'justify', color: 'white' },
                      children: [
                        (0, p.jsx)(o.A, {
                          variant: 'h6',
                          pb: 2,
                          pt: 1,
                          children: 'Experience Our Lab For Free!',
                        }),
                        'Skill-Based Education : Future of EducationDive into a creative space, the launch pad for mastering future technologies like Artificial Intelligence, Robotics, and Coding. Gain complete access to training materials and on-demand videos with an individual school dashboard.',
                      ],
                    })
                  : (0, p.jsx)(o.A, {
                      variant: 'body1',
                      sx: { maxWidth: 400, textAlign: 'justify', color: 'white' },
                      children:
                        'Greetings, esteemed Administrator! Your presence is pivotal in navigating the realm of our\n          system. Please proceed by entering your designated credentials to unlock access to the\n          administrative panel.',
                    }),
              ],
            }),
          });
        return (0, p.jsxs)(s.A, {
          sx: {
            minHeight: '100vh',
            backgroundImage: `url(${i})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          },
          children: [
            (0, p.jsx)(s.A, {
              sx: { alignItems: 'center', justifyContent: 'center' },
              children: h,
            }),
            (0, p.jsxs)(s.A, {
              component: 'main',
              direction: 'row',
              sx: { alignItems: 'center', justifyContent: 'center' },
              children: [l && x, d],
            }),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=3348.f46fd9ad.chunk.js.map
