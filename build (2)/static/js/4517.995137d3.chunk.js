'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [4517, 4886],
  {
    94517: (e, s, r) => {
      r.r(s), r.d(s, { default: () => a });
      var n = r(30743),
        t = r(24886),
        o = r(70579);
      function a(e) {
        let { type: s } = e;
        return (0, o.jsxs)(o.Fragment, {
          children: [
            (0, o.jsx)(n.t, { title: 'Create Password' }),
            (0, o.jsx)(t.default, { type: s }),
          ],
        });
      }
    },
    24886: (e, s, r) => {
      r.r(s), r.d(s, { default: () => P });
      var n = r(80899),
        t = r(46987),
        o = r(24858),
        a = r(18403),
        i = r(79456),
        d = r(88446),
        l = r(74600),
        c = r(50147),
        u = r(71716),
        h = r(94496),
        m = r(38246),
        p = r(51787),
        x = r(22590),
        w = r(65381),
        f = r(67132),
        b = r(59229),
        g = r(44592),
        j = r(31983),
        y = r(77804),
        A = r(77105),
        v = r(70579);
      function P(e) {
        let { type: s } = e;
        const r = (0, b.C)(),
          P = (0, i.wA)(),
          k = (0, f.rd)(),
          C = (0, f.g)(),
          { enqueueSnackbar: q } = (0, t.dh)(),
          { loading: _ } = (0, i.d4)((e) => ({ loading: e.auth.passwordLoading })),
          I = n.Ik().shape({
            newPassword: n
              .Yj()
              .min(6, 'Password must be at least 6 characters')
              .required('Password is required'),
            confirmPassword: n
              .Yj()
              .required('Confirm password is required')
              .oneOf([n.KR('newPassword')], 'Passwords must match'),
          }),
          R = null === C || void 0 === C ? void 0 : C.type,
          S = () => {
            switch (R) {
              case 'partner':
                return 'partner';
              case 'school':
                return 'school_user';
              case 'student':
                return 'student';
              case 'member':
                return 'member';
              case 'learning_center':
                return 'learning_center';
              default:
                return '';
            }
          },
          F = (0, o.mN)({
            mode: 'onChange',
            resolver: (0, a.t)(I),
            defaultValues: { newPassword: '', confirmPassword: '' },
          }),
          {
            handleSubmit: W,
            formState: { isSubmitting: Y },
          } = F,
          N = W(async (e) => {
            const s = {
              state: { ...e, user_type: S() },
              enqueueSnackbar: q,
              router: k,
              token: null === C || void 0 === C ? void 0 : C.token,
              type: R,
            };
            P((0, j.JR)(s));
          }),
          T = (0, v.jsxs)(l.A, {
            spacing: 3,
            alignItems: 'center',
            children: [
              (0, v.jsx)(A.o3, {
                name: 'newPassword',
                label: 'Password',
                type: r.value ? 'text' : 'password',
                InputProps: {
                  endAdornment: (0, v.jsx)(p.A, {
                    position: 'end',
                    children: (0, v.jsx)(u.A, {
                      onClick: r.onToggle,
                      edge: 'end',
                      children: (0, v.jsx)(y.A, {
                        icon: r.value ? 'solar:eye-bold' : 'solar:eye-closed-bold',
                      }),
                    }),
                  }),
                },
              }),
              (0, v.jsx)(A.o3, {
                name: 'confirmPassword',
                label: 'Confirm New Password',
                type: r.value ? 'text' : 'password',
                InputProps: {
                  endAdornment: (0, v.jsx)(p.A, {
                    position: 'end',
                    children: (0, v.jsx)(u.A, {
                      onClick: r.onToggle,
                      edge: 'end',
                      children: (0, v.jsx)(y.A, {
                        icon: r.value ? 'solar:eye-bold' : 'solar:eye-closed-bold',
                      }),
                    }),
                  }),
                },
              }),
              (0, v.jsx)(m.A, {
                fullWidth: !0,
                size: 'large',
                type: 'submit',
                variant: 'contained',
                loading: Y || _,
                children: 'create' === s ? 'Create Password' : 'Reset Password',
              }),
              (0, v.jsxs)(d.A, {
                component: w.W,
                href: x.f.public.home,
                color: 'inherit',
                variant: 'subtitle2',
                sx: { alignItems: 'center', display: 'inline-flex' },
                children: [
                  (0, v.jsx)(y.A, { icon: 'eva:arrow-ios-back-fill', width: 16 }),
                  'Return to sign in',
                ],
              }),
              (0, v.jsx)(d.A, {
                component: w.W,
                href: x.f.auth.forgot_password,
                color: 'inherit',
                variant: 'subtitle2',
                sx: {
                  alignItems: 'center',
                  display: 'inline-flex',
                  textDecoration: 'underline',
                  color: '#00A76F',
                },
                children: 'Reset Verification',
              }),
            ],
          }),
          V = (0, v.jsxs)(v.Fragment, {
            children: [
              (0, v.jsx)(g.m1, { sx: { height: 96 } }),
              (0, v.jsxs)(l.A, {
                spacing: 1,
                sx: { mt: 3, mb: 5 },
                children: [
                  (0, v.jsxs)(h.A, {
                    variant: 'h4',
                    children: [
                      'create' === s ? 'Create ' : 'Reset',
                      ' password for',
                      (0, v.jsx)('br', {}),
                      ' your account',
                    ],
                  }),
                  (0, v.jsx)(h.A, {
                    variant: 'body2',
                    color: c.A[600],
                    children: 'Email verification has been successfully completed.',
                  }),
                  (0, v.jsxs)(h.A, {
                    variant: 'body2',
                    sx: { color: 'text.secondary' },
                    children: [
                      'You are now able to ',
                      'create' === s ? 'create' : 'reset',
                      ' a password for your account.',
                      (0, v.jsx)('br', {}),
                      'Please ensure that your password is unique and strong.',
                    ],
                  }),
                ],
              }),
            ],
          });
        return (0, v.jsxs)(A.Ay, { methods: F, onSubmit: N, children: [V, T] });
      }
    },
  },
]);
//# sourceMappingURL=4517.995137d3.chunk.js.map
