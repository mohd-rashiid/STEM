'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [1298],
  {
    51298: (e, r, a) => {
      a.r(r), a.d(r, { default: () => _ });
      var s = a(30743),
        o = a(80899),
        i = a(46987),
        n = a(24858),
        l = a(18403),
        t = a(79456),
        d = a(73216),
        c = a(88446),
        u = a(71861),
        m = a(74600),
        g = a(71716),
        h = a(94496),
        x = a(38246),
        b = a(51787),
        p = a(22590),
        A = a(59229),
        f = a(97352),
        j = a(90761),
        y = a(31983),
        v = a(77804),
        w = a(77105),
        k = a(70579);
      function S(e) {
        let { role: r } = e;
        const a = (0, d.Zp)(),
          s = (0, t.wA)(),
          S = (0, d.zy)(),
          { enqueueSnackbar: _ } = (0, i.dh)(),
          { error: C, loading: E } = (0, t.d4)((e) => ({
            error: e.auth.error,
            loading: e.auth.loginLoading,
          })),
          q = null === S || void 0 === S ? void 0 : S.search.substring(1),
          z = (0, A.C)(),
          F = o
            .Ik()
            .shape({
              email: o
                .Yj()
                .required('Email is required')
                .email('Email must be a valid email address'),
              password: o.Yj().required('Password is required'),
            }),
          L = (0, n.mN)({ resolver: (0, l.t)(F), defaultValues: { email: '', password: '' } }),
          {
            handleSubmit: P,
            formState: { isSubmitting: N },
          } = L,
          $ = P(async (e) => {
            const o = { state: e, dispatch: s, navigate: a, enqueueSnackbar: _, isExam: q };
            switch (r) {
              case p.a.admin:
                s((0, y.nA)(o));
                break;
              case p.a.academy:
                s((0, y.V9)(o));
                break;
              case p.a.partner:
                s((0, y.gP)(o));
                break;
              case p.a.school:
                s((0, y.C3)(o));
                break;
              case p.a.member:
                s((0, y.Sg)(o));
            }
          });
        console.log(r);
        const W = (0, k.jsxs)(m.A, {
            spacing: 0.5,
            sx: { mb: 2 },
            children: [
              (0, k.jsx)(h.A, {
                color: f.colors.stem_blue,
                variant: 'h4',
                children: 'Log in to STEM Academy',
              }),
              (0, k.jsxs)(h.A, {
                sx: { fontWeight: '200', color: '#767676', fontSize: '14px', textAlign: 'start' },
                children: [
                  'New User? \xa0',
                  (0, k.jsx)(c.A, {
                    href:
                      'isExam' === q
                        ? `${p.f.public.academy_regstration}?${q}`
                        : p.f.public.academy_regstration,
                    variant: 'body2',
                    sx: {
                      alignSelf: 'flex-end',
                      color: '#00A76F',
                      fontSize: '14px',
                      cursor: 'pointer',
                      fontWeight: '700',
                    },
                    children: 'Create an account',
                  }),
                ],
              }),
              (0, k.jsx)(m.A, { direction: 'row', spacing: 0.5 }),
            ],
          }),
          I = (0, k.jsxs)(m.A, {
            spacing: 0.5,
            sx: { mb: 2 },
            children: [
              (0, k.jsxs)(h.A, { variant: 'h4', children: [r, ' Login'] }),
              (0, k.jsx)(h.A, {
                sx: { fontSize: '.7rem', color: '#9EA0A3' },
                children: 'Please provide your credentials',
              }),
              'Admin' !== r &&
                'Member' !== r &&
                (0, k.jsxs)(m.A, {
                  direction: 'row',
                  spacing: 0.5,
                  my: 1,
                  children: [
                    (0, k.jsx)(h.A, { variant: 'body2', children: 'New user?' }),
                    (0, k.jsx)(c.A, {
                      href: (() => {
                        let e;
                        switch (r) {
                          case p.a.partner:
                            e = p.f.public.partner_regstration;
                            break;
                          case p.a.school:
                            e = p.f.public.school_regstration;
                            break;
                          default:
                            e = p.f.public.academy_regstration;
                        }
                        return e;
                      })(),
                      variant: 'subtitle2',
                      color: '#00A76F',
                      children: 'Register Now',
                    }),
                  ],
                }),
            ],
          }),
          M = (0, k.jsxs)(m.A, {
            spacing: 2.5,
            children: [
              (0, k.jsx)(w.o3, { name: 'email', label: 'Email address' }),
              (0, k.jsx)(w.o3, {
                name: 'password',
                label: 'Password',
                type: z.value ? 'text' : 'password',
                InputProps: {
                  endAdornment: (0, k.jsx)(b.A, {
                    position: 'end',
                    children: (0, k.jsx)(g.A, {
                      onClick: z.onToggle,
                      edge: 'end',
                      children: (0, k.jsx)(v.A, {
                        icon: z.value ? 'solar:eye-bold' : 'solar:eye-closed-bold',
                      }),
                    }),
                  }),
                },
              }),
              (0, k.jsx)(c.A, {
                href: `${p.f.auth.forgot_password}?param=${r}`,
                variant: 'body2',
                underline: 'always',
                sx: {
                  alignSelf: 'flex-end',
                  color: '#767676',
                  cursor: 'pointer',
                  textDecorationColor: '#767676',
                },
                children: 'Forgot password?',
              }),
              (0, k.jsx)(x.A, {
                sx: {
                  backgroundColor: r === p.a.academy ? f.colors.stem_blue : '#F49935',
                  color: 'white',
                },
                fullWidth: !0,
                size: 'large',
                type: 'submit',
                variant: 'contained',
                loading: N || E,
                color: r === p.a.academy ? 'info' : 'warning',
                children: 'Login to Account',
              }),
            ],
          });
        return (0, k.jsxs)(m.A, {
          sx: {
            backgroundColor: 'white',
            padding: r !== p.a.academy && '3rem 2rem',
            borderRadius: '10px ',
            ...(0, j.ab)({ imgUrl: '/assets/background/overlay_2.jpg' }),
          },
          children: [
            r === p.a.academy ? W : I,
            (null === C || void 0 === C ? void 0 : C.message) &&
              (0, k.jsx)(u.A, {
                severity: 'error',
                sx: { mb: 3 },
                children: null === C || void 0 === C ? void 0 : C.message,
              }),
            (0, k.jsx)(w.Ay, { methods: L, onSubmit: $, children: M }),
          ],
        });
      }
      a(65381);
      function _(e) {
        let { role: r } = e;
        return (0, k.jsxs)(k.Fragment, {
          children: [(0, k.jsx)(s.t, { title: 'Login' }), (0, k.jsx)(S, { role: r })],
        });
      }
    },
  },
]);
//# sourceMappingURL=1298.f4ec0c2d.chunk.js.map
