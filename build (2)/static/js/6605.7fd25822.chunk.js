'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [6605],
  {
    76605: (e, a, s) => {
      s.r(a), s.d(a, { default: () => v });
      var n = s(49367),
        r = s(80899),
        t = s(46987),
        i = s(24858),
        l = s(73216),
        o = s(18403),
        c = s(79456),
        d = s(88446),
        u = s(74600),
        h = s(94496),
        m = s(38246),
        p = s(22590),
        x = s(65381),
        b = s(44592),
        g = s(31983),
        f = s(77804),
        j = s(77105),
        w = s(70579);
      function y() {
        var e;
        const a = r
            .Ik()
            .shape({
              email: r
                .Yj()
                .required('Email is required')
                .email('Email must be a valid email address'),
            }),
          s = (0, c.wA)(),
          { enqueueSnackbar: n } = (0, t.dh)(),
          y = (0, l.zy)(),
          v =
            null === y || void 0 === y || null === (e = y.search) || void 0 === e
              ? void 0
              : e.split('?param=')[1],
          { loading: k } = (0, c.d4)((e) => ({ loading: e.auth.loading })),
          A = () => {
            switch (v) {
              case 'Partner':
                return 'partner';
              case 'Admin':
                return 'admin';
              case 'School':
                return 'school_user';
              case 'Student':
                return 'student';
              default:
                return '';
            }
          },
          S = (0, i.mN)({ resolver: (0, o.t)(a), defaultValues: { email: '' } }),
          {
            handleSubmit: _,
            formState: { isSubmitting: q },
          } = S,
          C = _(async (e) => {
            const a = { state: { ...e, user_type: A() }, enqueueSnackbar: n, handleRoles: A };
            s((0, g.BD)(a));
          }),
          F = (0, w.jsxs)(u.A, {
            spacing: 3,
            alignItems: 'center',
            children: [
              (0, w.jsx)(j.o3, { name: 'email', label: 'Email address' }),
              (0, w.jsx)(m.A, {
                fullWidth: !0,
                size: 'large',
                type: 'submit',
                variant: 'contained',
                loading: q || k,
                endIcon: (0, w.jsx)(f.A, { icon: 'eva:arrow-ios-forward-fill' }),
                sx: { justifyContent: 'space-between', pl: 2, pr: 1.5 },
                children: 'Send Request',
              }),
              (0, w.jsxs)(d.A, {
                component: x.W,
                href: (() => {
                  let e;
                  switch (v) {
                    case 'Partner':
                      e = p.f.public.partner_login;
                      break;
                    case 'School':
                      e = p.f.public.school_login;
                      break;
                    case 'Student':
                      e = p.f.public.academy_login;
                      break;
                    default:
                      e = p.f.public.admin_login;
                  }
                  return e;
                })(),
                color: 'inherit',
                variant: 'subtitle2',
                sx: { alignItems: 'center', display: 'inline-flex' },
                children: [
                  (0, w.jsx)(f.A, { icon: 'eva:arrow-ios-back-fill', width: 16 }),
                  'Return to sign in',
                ],
              }),
            ],
          }),
          I = (0, w.jsxs)(w.Fragment, {
            children: [
              (0, w.jsx)(b.BG, { sx: { height: 96 } }),
              (0, w.jsxs)(u.A, {
                spacing: 1,
                sx: { mt: 3, mb: 5 },
                children: [
                  (0, w.jsx)(h.A, { variant: 'h3', children: 'Forgot your password?' }),
                  (0, w.jsx)(h.A, {
                    variant: 'body2',
                    sx: { color: 'text.secondary' },
                    children:
                      'Please enter the email address associated with your account and We will email you a link to reset your password.',
                  }),
                ],
              }),
            ],
          });
        return (0, w.jsxs)(j.Ay, { methods: S, onSubmit: C, children: [I, F] });
      }
      function v() {
        return (0, w.jsxs)(w.Fragment, {
          children: [
            (0, w.jsx)(n.mg, {
              children: (0, w.jsx)('title', { children: ' Auth Classic: Forgot Password' }),
            }),
            (0, w.jsx)(y, {}),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=6605.7fd25822.chunk.js.map
