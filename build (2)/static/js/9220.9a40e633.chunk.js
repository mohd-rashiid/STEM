'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [9220],
  {
    64155: (e, i, s) => {
      s.r(i), s.d(i, { default: () => I });
      var t = s(80899),
        o = s(24858),
        r = s(73216),
        n = s(65043),
        l = s(18403),
        d = s(79456),
        a = s(88446),
        c = s(71716),
        u = s(38246),
        p = s(96446),
        x = s(74600),
        h = s(36591),
        g = s(94496),
        m = s(71861),
        j = s(51787),
        v = s(49633),
        f = s(67132),
        A = s(22590),
        b = s(59229),
        y = s(17344);
      const w = s.p + 'static/media/quick_register.0f08e10ff9496cf48eb4.png';
      var C = s(1427),
        k = s(31983),
        D = s(77804),
        q = s(77105),
        R = s(93453),
        S = s(70579);
      const W = t
        .Ik()
        .shape({
          email: t.Yj().email('Invalid email').required('Email is required'),
          password: t
            .Yj()
            .when('isReturningUser', { is: !0, then: t.Yj().required('Password is required') }),
          otp: t
            .Yj()
            .when('isOtpRequired', {
              is: !0,
              then: t.Yj().length(4, 'OTP must be 4 digits').required('OTP is required'),
            }),
        });
      function I() {
        const e = (0, d.wA)(),
          i = (0, r.Zp)(),
          {
            quickRegisterData: s,
            error: t,
            loading: I,
            courseDetails: E,
            otpData: B,
          } = (0, d.d4)((e) => {
            var i;
            return {
              courseDetails: e.Course.publicCourseDetails,
              quickRegisterData: e.auth.quickRegisterData,
              otpData: e.auth.otpData,
              otpLoading: null === (i = e.auth.otpData) || void 0 === i ? void 0 : i.response,
              error: e.auth.error,
              loading: e.auth.loading,
            };
          }),
          P = (0, b.C)(),
          T = (0, f.g)(),
          _ = null === T || void 0 === T ? void 0 : T.id,
          z = null === E || void 0 === E ? void 0 : E.course_type,
          O = null === E || void 0 === E ? void 0 : E.title,
          [F, Y] = (0, n.useState)('email');
        (0, n.useEffect)(() => {
          Y('email'), e((0, y.l)());
        }, [e]),
          (0, n.useEffect)(() => {
            if (null !== T && void 0 !== T && T.id) {
              const i = { courseId: _, dispatch: e };
              e((0, C.$W)(i));
            }
          }, [_, e, null === T || void 0 === T ? void 0 : T.id]),
          (0, n.useEffect)(() => {
            var e;
            null !== s && void 0 !== s && s.is_registered
              ? Y('password')
              : null !== B && void 0 !== B && null !== (e = B.response) && void 0 !== e && e.message
                ? Y('register')
                : null !== s && void 0 !== s && s.user
                  ? Y('otp')
                  : Y('email');
          }, [s, B]);
        const H = (e) => {
            Y(e);
          },
          U = (0, n.useMemo)(
            () => ({ email: '', password: '', otp: '', isReturningUser: !1, isOtpRequired: !1 }),
            []
          ),
          V = (0, o.mN)({ resolver: (0, l.t)(W), defaultValues: U }),
          {
            handleSubmit: $,
            watch: L,
            formState: { isSubmitting: M },
          } = V,
          N = L('email'),
          Q = () => {
            e((0, y.l)()), H('email');
          },
          Z = $(async (t) => {
            'email' === F
              ? e((0, k.pb)({ state: { email: t.email }, dispatch: e, handleChangeStep: H }))
              : 'password' === F
                ? e(
                    (0, k.rj)({
                      state: { email: t.email, password: t.password },
                      dispatch: e,
                      courseId: _,
                      title: O,
                      courseType: z,
                      navigate: i,
                    })
                  )
                : 'otp' === F &&
                  e(
                    (0, k.bH)({
                      state: { otp: t.otp, userId: null === s || void 0 === s ? void 0 : s.user },
                      is_quick_register: !0,
                      dispatch: e,
                    })
                  );
          });
        return (0, S.jsx)(p.A, {
          children: (0, S.jsxs)(x.A, {
            direction: { xs: 'column', md: 'row' },
            height: '100vh',
            sx: { borderTop: '1px solid #e5e2e2' },
            children: [
              (0, S.jsx)(x.A, {
                flex: 1.3,
                justifyContent: 'center',
                alignItems: 'center',
                sx: { bgcolor: '#EAF3FF' },
                p: 4,
                children: (0, S.jsx)(h.A, {
                  component: 'img',
                  image: w,
                  alt: 'Quick Register',
                  sx: { maxWidth: '60%', height: 'auto' },
                }),
              }),
              (0, S.jsx)(x.A, {
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                p: 4,
                children: (0, S.jsxs)(x.A, {
                  spacing: 3,
                  width: '100%',
                  maxWidth: 350,
                  children: [
                    (0, S.jsxs)(q.Ay, {
                      methods: V,
                      onSubmit: Z,
                      children: [
                        'email' === F &&
                          (0, S.jsxs)(x.A, {
                            spacing: 3,
                            children: [
                              (0, S.jsxs)(p.A, {
                                children: [
                                  (0, S.jsx)(g.A, {
                                    variant: 'h6',
                                    mb: 2,
                                    fontWeight: 'bold',
                                    children: 'Enter your email',
                                  }),
                                  (0, S.jsx)(g.A, {
                                    variant: 'body2',
                                    children: 'Please login to continue checkout',
                                  }),
                                ],
                              }),
                              (0, S.jsx)(q.o3, {
                                name: 'email',
                                label: 'Enter your email address',
                                size: 'medium',
                                fullWidth: !0,
                                sx: { borderRadius: 0 },
                              }),
                              (0, S.jsx)(u.A, {
                                type: 'submit',
                                variant: 'contained',
                                sx: { bgcolor: '#1A447B', color: 'white', borderRadius: 1, p: 1 },
                                loading: M || I,
                                children: 'Continue',
                              }),
                            ],
                          }),
                        'password' === F &&
                          (0, S.jsxs)(x.A, {
                            spacing: 3,
                            children: [
                              (0, S.jsxs)(p.A, {
                                children: [
                                  (0, S.jsxs)(g.A, {
                                    mb: 0.5,
                                    sx: { color: '#212B36', fontWeight: 700, fontSize: '24px' },
                                    children: [
                                      'Hi, ',
                                      null === s || void 0 === s ? void 0 : s.student,
                                    ],
                                  }),
                                  (0, S.jsx)(g.A, {
                                    sx: { color: '#212B36', fontWeight: 700, fontSize: '24px' },
                                    children: 'Enter your password',
                                  }),
                                  (0, S.jsxs)(p.A, {
                                    sx: { display: 'flex', alignItems: 'center', gap: 1, mt: 1 },
                                    children: [
                                      (0, S.jsx)(p.A, {
                                        sx: {
                                          border: '1px solid #B1C0D4',
                                          borderRadius: '16px',
                                          px: 2,
                                          py: 0.5,
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          fontSize: '14px',
                                          color: '#515F73',
                                        },
                                        children: N,
                                      }),
                                      (0, S.jsx)(g.A, {
                                        onClick: Q,
                                        sx: {
                                          color: '#1A447B',
                                          fontSize: '12px',
                                          fontWeight: 500,
                                          cursor: 'pointer',
                                        },
                                        children: 'Change',
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (null === t || void 0 === t ? void 0 : t.message) &&
                                (0, S.jsx)(m.A, {
                                  severity: 'error',
                                  sx: { mb: 3 },
                                  children: null === t || void 0 === t ? void 0 : t.message,
                                }),
                              (0, S.jsx)(q.o3, {
                                name: 'password',
                                label: 'Enter password',
                                type: null !== P && void 0 !== P && P.value ? 'text' : 'password',
                                fullWidth: !0,
                                InputProps: {
                                  endAdornment: (0, S.jsx)(j.A, {
                                    position: 'end',
                                    children: (0, S.jsx)(c.A, {
                                      onClick: P.onToggle,
                                      edge: 'end',
                                      children: (0, S.jsx)(D.A, {
                                        icon: P.value ? 'solar:eye-bold' : 'solar:eye-closed-bold',
                                      }),
                                    }),
                                  }),
                                },
                              }),
                              (0, S.jsx)(x.A, {
                                direction: 'row',
                                justifyContent: 'flex-end',
                                children: (0, S.jsx)(a.A, {
                                  href: `${A.f.auth.forgot_password}?param=Student`,
                                  variant: 'body2',
                                  sx: { color: 'black', textDecoration: 'none' },
                                  children: 'Forgot password?',
                                }),
                              }),
                              (0, S.jsx)(v.A, {
                                sx: { bgcolor: '#1A447B', color: 'white' },
                                fullWidth: !0,
                                size: 'large',
                                type: 'submit',
                                variant: 'contained',
                                loading: M || I,
                                children: 'Continue',
                              }),
                            ],
                          }),
                        'otp' === F &&
                          (0, S.jsxs)(x.A, {
                            spacing: 3,
                            children: [
                              (0, S.jsxs)(p.A, {
                                sx: { display: 'flex', flexDirection: 'column', gap: 1 },
                                children: [
                                  (0, S.jsx)(g.A, {
                                    variant: 'h6',
                                    fontWeight: 'bold',
                                    children: 'Enter OTP',
                                  }),
                                  (0, S.jsx)(g.A, {
                                    variant: 'body2',
                                    sx: { color: '#637381' },
                                    children: 'Please enter the 4-digit verification code sent to',
                                  }),
                                  (0, S.jsxs)(p.A, {
                                    sx: { display: 'flex' },
                                    children: [
                                      (0, S.jsx)(g.A, {
                                        component: 'span',
                                        sx: {
                                          color: '#515F73',
                                          border: '1px solid grey',
                                          borderRadius: 5,
                                          px: 1,
                                        },
                                        children: N,
                                      }),
                                      (0, S.jsx)(g.A, {
                                        onClick: Q,
                                        ml: 1,
                                        mt: 1,
                                        sx: { color: '#1A447B', fontSize: '12px', fontWeight: 500 },
                                        children: 'Change',
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, S.jsxs)(p.A, {
                                sx: { display: 'flex', justifyContent: 'space-between' },
                                children: [
                                  (0, S.jsxs)(g.A, {
                                    variant: 'body2',
                                    textAlign: 'center',
                                    children: ['Didn\u2019t get your OTP?', ' '],
                                  }),
                                  (0, S.jsx)(a.A, {
                                    href: '#',
                                    variant: 'body2',
                                    sx: { color: '#1A447B', textDecoration: 'none' },
                                    onClick: () => {
                                      e((0, k.pb)({ state: { email: N }, dispatch: e }));
                                    },
                                    children: 'Resend OTP',
                                  }),
                                ],
                              }),
                              (null === t || void 0 === t ? void 0 : t.message) &&
                                (0, S.jsx)(m.A, {
                                  severity: 'error',
                                  sx: { mb: 3 },
                                  children: null === t || void 0 === t ? void 0 : t.message,
                                }),
                              (0, S.jsx)(q.q9, { length: 4, name: 'otp' }),
                              (0, S.jsx)(u.A, {
                                type: 'submit',
                                variant: 'contained',
                                sx: { bgcolor: '#1A447B', color: 'white', borderRadius: 1, p: 1 },
                                loading: M || I,
                                children: 'Verify otp',
                              }),
                            ],
                          }),
                      ],
                    }),
                    'register' === F &&
                      (0, S.jsx)(R.A, { courseType: z, title: O, email: N, courseId: _ }),
                  ],
                }),
              }),
            ],
          }),
        });
      }
    },
  },
]);
//# sourceMappingURL=9220.9a40e633.chunk.js.map
