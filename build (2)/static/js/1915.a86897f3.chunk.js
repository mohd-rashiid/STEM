'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [1915],
  {
    1915: (e, o, i) => {
      i.r(o), i.d(o, { default: () => z });
      var s = i(73216),
        n = i(65043),
        t = i(79456),
        l = i(96446),
        r = i(94496),
        a = i(74600),
        d = i(29013),
        c = i(40360),
        u = i(67784),
        x = i(68903),
        h = i(12110),
        m = i(36591),
        p = i(26494),
        v = i(36930),
        g = i(81557),
        b = i(73158),
        f = i(71861),
        A = i(22590),
        j = i(36026),
        C = i(48753),
        y = i(16236),
        w = i(26706),
        k = i(44847),
        S = i(69039),
        W = i(70579);
      const _ = 8;
      function z() {
        const e = (0, t.wA)(),
          o = (0, s.Zp)(),
          { studentCourses: i, schoolCourses: z } = (0, t.d4)((e) => ({
            studentCourses: e.student.studentCourses,
            schoolCourses: e.student.schoolCourses,
            loading: e.student.loading,
          })),
          [F, B] = (0, n.useState)(''),
          [M, R] = (0, n.useState)(1),
          [H, L] = (0, n.useState)('academy'),
          [D, I] = (0, n.useState)({ open: !1, message: '' });
        (0, n.useEffect)(() => {
          const o = { search: F, page: M, limit: _ };
          e('academy' === H ? (0, j.ID)(o) : (0, j.Ke)(o));
        }, [e, F, M, H]);
        const O = () => {
            I({ open: !1, message: '' });
          },
          E =
            'academy' === H
              ? null === i || void 0 === i
                ? void 0
                : i.studentCourses
              : null === z || void 0 === z
                ? void 0
                : z.studentCourses,
          G =
            'academy' === H
              ? (null === i || void 0 === i ? void 0 : i.total) || 0
              : (null === z || void 0 === z ? void 0 : z.total) || 0,
          N = Math.ceil(G / _);
        return (0, W.jsxs)(l.A, {
          sx: { p: { xs: 2, md: 5 }, background: '#f8f9fc', minHeight: '100vh' },
          children: [
            (0, W.jsxs)(l.A, {
              sx: {
                maxWidth: 1e3,
                mx: { xs: 1, md: 'auto' },
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 3,
                mt: 3,
              },
              children: [
                (0, W.jsx)(r.A, { variant: 'h6', fontWeight: 600, children: 'My Learning' }),
                (0, W.jsxs)(a.A, {
                  direction: 'row',
                  spacing: 2,
                  children: [
                    (0, W.jsx)(r.A, {
                      variant: 'body1',
                      sx: {
                        cursor: 'pointer',
                        color: '#1A447B',
                        fontWeight: 600,
                        fontSize: '14px',
                      },
                      onClick: () => {
                        o(A.f.public.academy_landing);
                      },
                      children: 'For More Courses',
                    }),
                    (0, W.jsx)(r.A, {
                      variant: 'body1',
                      sx: {
                        cursor: 'pointer',
                        color: '#1A447B',
                        fontWeight: 500,
                        fontSize: '14px',
                      },
                      onClick: () => {
                        o(-1);
                      },
                      children: 'Go back',
                    }),
                  ],
                }),
              ],
            }),
            (0, W.jsxs)(l.A, {
              sx: {
                maxWidth: 1e3,
                mx: 'auto',
                backgroundColor: '#F5F5F5',
                p: 3,
                borderRadius: 2,
                boxShadow: 2,
              },
              children: [
                (0, W.jsxs)(d.A, {
                  value: H,
                  onChange: (e, o) => {
                    L(o), R(1);
                  },
                  sx: { mb: 2 },
                  indicatorColor: 'primary',
                  children: [
                    (0, W.jsx)(c.A, { label: 'Academy Courses', value: 'academy' }),
                    (0, W.jsx)(c.A, { label: 'School Courses', value: 'school' }),
                  ],
                }),
                (0, W.jsx)(u.A, {
                  sx: {
                    borderRadius: 1,
                    '& input': { py: 1.2 },
                    width: { xs: '100%', md: '35%' },
                    mb: 2,
                  },
                  placeholder: 'Search...',
                  variant: 'outlined',
                  size: 'medium',
                  value: F,
                  onChange: (e) => {
                    B(e.target.value), R(1);
                  },
                }),
                (0, W.jsx)(x.Ay, {
                  container: !0,
                  spacing: 2,
                  mt: 2,
                  children:
                    0 === G
                      ? (0, W.jsx)(x.Ay, {
                          item: !0,
                          xs: 12,
                          children: (0, W.jsx)(k.A, {
                            filled: !0,
                            title: 'No enrolled courses',
                            sx: { py: 10 },
                          }),
                        })
                      : null === E || void 0 === E
                        ? void 0
                        : E.map((i) => {
                            var s, n, t;
                            const { course: d, id: c, completion_percentage: u } = i;
                            return (0, W.jsx)(
                              x.Ay,
                              {
                                item: !0,
                                xs: 12,
                                sm: 6,
                                md: 3,
                                children: (0, W.jsxs)(h.A, {
                                  sx: {
                                    borderRadius: 2,
                                    boxShadow: 1,
                                    overflow: 'hidden',
                                    transition: '0.3s',
                                    '&:hover': { boxShadow: 4 },
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    cursor: 'pointer',
                                  },
                                  onClick: () =>
                                    ((i) => {
                                      var s, n, t, l, r, a, d;
                                      const c = (
                                        null === i ||
                                        void 0 === i ||
                                        null === (s = i.course) ||
                                        void 0 === s ||
                                        null === (n = s.title) ||
                                        void 0 === n
                                          ? void 0
                                          : n.trim()
                                      ).replace(/\s+/g, '-');
                                      (null !== i && void 0 !== i && i.school) ||
                                      (null !== i &&
                                        void 0 !== i &&
                                        null !== (t = i.school) &&
                                        void 0 !== t &&
                                        null !== (l = t.current_subscription) &&
                                        void 0 !== l &&
                                        l.payment_status)
                                        ? null !== i &&
                                          void 0 !== i &&
                                          null !== (r = i.school) &&
                                          void 0 !== r &&
                                          r.current_subscription &&
                                          'paid' ===
                                            (null === i ||
                                            void 0 === i ||
                                            null === (a = i.school) ||
                                            void 0 === a ||
                                            null === (d = a.current_subscription) ||
                                            void 0 === d
                                              ? void 0
                                              : d.payment_status)
                                          ? o(A.f.public.course_view(c))
                                          : e(
                                              (0, S.P)({
                                                type: 'warning',
                                                message: 'Course is Locked',
                                              })
                                            )
                                        : o(A.f.public.course_view(c));
                                    })(i),
                                  children: [
                                    (0, W.jsx)(m.A, {
                                      component: 'img',
                                      height: '180',
                                      image:
                                        (null === d ||
                                        void 0 === d ||
                                        null === (s = d.images) ||
                                        void 0 === s ||
                                        null === (n = s[0]) ||
                                        void 0 === n
                                          ? void 0
                                          : n.url) || '/assets/images/lms/academy_bg.png',
                                      alt: d.title,
                                    }),
                                    (null === d || void 0 === d ? void 0 : d.is_exclusive) &&
                                      (0, W.jsx)(w.A, {
                                        alt: 'exclusive badge',
                                        src: C.A,
                                        sx: {
                                          position: 'absolute',
                                          top: 157,
                                          right: 18,
                                          width: 50,
                                          height: 'auto',
                                        },
                                      }),
                                    (0, W.jsx)(l.A, {
                                      sx: {
                                        mt: 2.5,
                                        ml: 2,
                                        minHeight: 32,
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        gap: 0.5,
                                      },
                                      children:
                                        (null === d ||
                                        void 0 === d ||
                                        null === (t = d.grades) ||
                                        void 0 === t
                                          ? void 0
                                          : t.length) > 0 &&
                                        (0, W.jsx)(a.A, {
                                          direction: 'row',
                                          spacing: 0.5,
                                          sx: { flexWrap: 'wrap' },
                                          children:
                                            null === d || void 0 === d
                                              ? void 0
                                              : d.grades.map((e, o) =>
                                                  (0, W.jsx)(
                                                    l.A,
                                                    {
                                                      sx: { minWidth: 50 },
                                                      children: (0, W.jsx)(y.A, {
                                                        variant: 'soft',
                                                        sx: {
                                                          backgroundColor: '#FFF6E5',
                                                          borderRadius: 2,
                                                          fontWeight: 'normal',
                                                          fontSize: 12,
                                                          padding: '2px 6px',
                                                        },
                                                        children: e.title,
                                                      }),
                                                    },
                                                    o
                                                  )
                                                ),
                                        }),
                                    }),
                                    (0, W.jsxs)(p.A, {
                                      sx: { position: 'relative', flexGrow: 1 },
                                      children: [
                                        (0, W.jsx)(r.A, {
                                          fontSize: 14,
                                          fontWeight: 600,
                                          mt: 1,
                                          mb: 1,
                                          sx: {
                                            color: '#1A447B',
                                            minHeight: '3em',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: 'vertical',
                                          },
                                          children: d.title,
                                        }),
                                        (0, W.jsx)(v.A, {
                                          variant: 'determinate',
                                          value: u,
                                          sx: {
                                            height: 5,
                                            borderRadius: 1,
                                            backgroundColor: '#e0e0e0',
                                            '& .MuiLinearProgress-bar': {
                                              backgroundColor: '#1A447B',
                                            },
                                          },
                                        }),
                                        (0, W.jsxs)(r.A, {
                                          sx: {
                                            color: 'black',
                                            fontSize: 12,
                                            fontWeight: 500,
                                            marginTop: 0.5,
                                          },
                                          children: [Math.ceil(u), '% completed'],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              },
                              c
                            );
                          }),
                }),
              ],
            }),
            (0, W.jsx)(a.A, {
              sx: { display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 5, mb: 4 },
              children: (0, W.jsx)(g.A, {
                count: N,
                page: M,
                onChange: (e, o) => {
                  R(o);
                },
                className: 'custom-pagination',
              }),
            }),
            (0, W.jsx)(b.A, {
              open: D.open,
              autoHideDuration: 3e3,
              onClose: O,
              anchorOrigin: { vertical: 'bottom', horizontal: 'center' },
              children: (0, W.jsx)(f.A, {
                severity: 'warning',
                onClose: O,
                variant: 'filled',
                children: D.message,
              }),
            }),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=1915.a86897f3.chunk.js.map
