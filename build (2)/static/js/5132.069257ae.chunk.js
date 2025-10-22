'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [5132],
  {
    56703: (e, i, t) => {
      t.r(i), t.d(i, { default: () => T });
      var l = t(65043),
        o = t(40360),
        n = t(29013),
        r = t(96446),
        s = t(94496),
        a = t(19252),
        d = t(77804),
        c = t(29070),
        x = t(55900),
        u = t(79456),
        h = t(12110),
        v = t(67784),
        p = t(74600),
        m = t(81557);
      const f = t.p + 'static/media/no_resourses.cbdd5a682d28a42fecac.png';
      var A = t(36026),
        g = t(26706),
        j = t(90846),
        b = t(70579);
      function y() {
        const e = (0, u.wA)(),
          { studentResources: i } = (0, u.d4)((e) => ({
            studentResources: e.student.studentResources,
            loading: e.student.loading,
          })),
          t = (null === i || void 0 === i ? void 0 : i.total) || 0,
          [o, n] = (0, l.useState)(''),
          [a, d] = (0, l.useState)(1);
        (0, l.useEffect)(() => {
          const i = { search: o, page: a, limit: 8, dispatch: e };
          e((0, A.sy)(i));
        }, [e, a, o]);
        const c = Math.ceil(t / 8);
        return (0, b.jsxs)(r.A, {
          sx: { px: { xs: 2, sm: 3, md: 4 }, mb: 5 },
          children: [
            (0, b.jsxs)(h.A, {
              sx: {
                p: { xs: 3, sm: 4 },
                backgroundColor: '#F5F5F5',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              },
              children: [
                (0, b.jsx)(v.A, {
                  fullWidth: !0,
                  sx: { borderRadius: 1, '& input': { py: 1.2 }, mb: 2, maxWidth: { md: '50%' } },
                  placeholder: 'Search...',
                  variant: 'outlined',
                  size: 'large',
                  value: o,
                  onChange: (e) => {
                    n(e.target.value), d(1);
                  },
                }),
                0 === t
                  ? (0, b.jsxs)(p.A, {
                      sx: { justifyContent: 'center', alignItems: 'center', mt: 4, mb: 2 },
                      children: [
                        (0, b.jsx)(g.A, {
                          alt: 'no resource img',
                          src: f,
                          sx: { width: '150px', height: '236px' },
                        }),
                        (0, b.jsx)(s.A, {
                          sx: { color: '#637381', fontSize: '14px', mt: 2 },
                          children: 'No resources available',
                        }),
                      ],
                    })
                  : (0, b.jsx)(r.A, {
                      gap: 3,
                      display: 'grid',
                      mt: 2,
                      gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)',
                      },
                      children: ((null === i || void 0 === i ? void 0 : i.resources) || []).map(
                        (e, i) => (0, b.jsx)(j.A, { folder: e, index: i }, i)
                      ),
                    }),
              ],
            }),
            t > 0 &&
              (0, b.jsx)(p.A, {
                sx: {
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  mt: 5,
                  mb: 4,
                },
                children: (0, b.jsx)(m.A, {
                  count: c,
                  page: a,
                  onChange: (e, i) => {
                    d(i);
                  },
                  className: 'custom-pagination',
                }),
              }),
          ],
        });
      }
      var w = t(44584),
        C = t(21337),
        _ = t(896),
        S = t(69570),
        k = t(40710),
        F = t(39336),
        W = t(68903);
      function z() {
        const e = (0, u.wA)(),
          { studentCourseOrders: i } = (0, u.d4)((e) => ({
            studentCourseOrders: e.student.studentCourseOrders,
          })),
          t = (null === i || void 0 === i ? void 0 : i.total) || 0,
          o = Math.ceil(t / 8),
          [n, a] = (0, l.useState)(1);
        (0, l.useEffect)(() => {
          e((0, A.hC)({ search: '', page: n, limit: 8 }));
        }, [e, n]);
        return (0, b.jsx)(p.A, {
          spacing: 2,
          children: (0, b.jsxs)(h.A, {
            sx: { p: 3, mb: 5, backgroundColor: 'white', boxShadow: 2 },
            children: [
              0 === t
                ? (0, b.jsxs)(p.A, {
                    sx: { justifyContent: 'center', alignItems: 'center' },
                    children: [
                      (0, b.jsx)(g.A, {
                        alt: 'no resource img',
                        src: f,
                        sx: { width: '150px', height: '236px' },
                      }),
                      (0, b.jsx)(s.A, {
                        sx: { color: '#637381', fontSize: '14px' },
                        children: 'No course orders available',
                      }),
                    ],
                  })
                : ((null === i || void 0 === i ? void 0 : i.courseorders) || []).map((e, i) => {
                    var t, l, o, n, a, d, c, x, u, h, v;
                    return (0, b.jsxs)(
                      _.A,
                      {
                        sx: {
                          boxShadow: '1px 2px 8px rgba(0, 0, 0, 0.08)',
                          borderRadius: '8px',
                          mb: 1,
                          px: 2,
                        },
                        children: [
                          (0, b.jsx)(S.A, {
                            expandIcon: (0, b.jsx)(C.A, {}),
                            children: (0, b.jsxs)(p.A, {
                              direction: 'row',
                              alignItems: 'center',
                              width: '100%',
                              height: '78px',
                              spacing: 2,
                              children: [
                                (0, b.jsxs)(p.A, {
                                  sx: { flex: 1 },
                                  children: [
                                    (0, b.jsx)(s.A, {
                                      variant: 'body2',
                                      fontWeight: 'bold',
                                      sx: { color: '#637381', fontSize: '12px' },
                                      children: 'Order ID',
                                    }),
                                    (0, b.jsx)(s.A, {
                                      sx: { color: '#212B36', fontSize: '14px' },
                                      children: null === e || void 0 === e ? void 0 : e.order_id,
                                    }),
                                  ],
                                }),
                                (0, b.jsxs)(p.A, {
                                  sx: { flex: 2, alignItems: 'flex-start', minWidth: '150px' },
                                  children: [
                                    (0, b.jsx)(s.A, {
                                      variant: 'body2',
                                      fontWeight: 'bold',
                                      sx: { color: '#637381', fontSize: '12px' },
                                      children: 'Course',
                                    }),
                                    (0, b.jsx)(s.A, {
                                      sx: { color: '#212B36', fontSize: '14px', mt: '2px' },
                                      children:
                                        (null === e ||
                                        void 0 === e ||
                                        null === (t = e.course) ||
                                        void 0 === t
                                          ? void 0
                                          : t.title) || 'N/A',
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                          (0, b.jsxs)(k.A, {
                            children: [
                              (0, b.jsxs)(r.A, {
                                mb: 3,
                                children: [
                                  (0, b.jsx)(s.A, {
                                    variant: 'body2',
                                    fontWeight: 'bold',
                                    sx: { color: '#637381', fontSize: '12px', fontWeight: 600 },
                                    children: 'Date',
                                  }),
                                  (0, b.jsx)(s.A, {
                                    variant: 'body2',
                                    sx: { color: '#212B36' },
                                    children:
                                      null !== e && void 0 !== e && e.createdAt
                                        ? (0, w.A)(
                                            new Date(
                                              null === e || void 0 === e ? void 0 : e.createdAt
                                            ),
                                            'dd/MM/yyyy'
                                          )
                                        : 'N/A',
                                  }),
                                ],
                              }),
                              (0, b.jsxs)(p.A, {
                                direction: 'row',
                                alignItems: 'center',
                                children: [
                                  (0, b.jsx)(s.A, {
                                    variant: 'body2',
                                    fontWeight: 'bold',
                                    sx: {
                                      whiteSpace: 'nowrap',
                                      pr: 1,
                                      color: '#637381',
                                      fontSize: '12px',
                                      fontWeight: 600,
                                    },
                                    children: 'PAYMENT DETAILS',
                                  }),
                                  (0, b.jsx)(F.A, {
                                    sx: { flexGrow: 1, height: 1, backgroundColor: '#EEEEEE' },
                                  }),
                                ],
                              }),
                              (0, b.jsxs)(W.Ay, {
                                container: !0,
                                spacing: 2,
                                sx: { mt: 1 },
                                children: [
                                  (0, b.jsxs)(W.Ay, {
                                    item: !0,
                                    xs: 4,
                                    children: [
                                      (0, b.jsx)(s.A, {
                                        variant: 'body2',
                                        fontWeight: 'bold',
                                        sx: { color: '#637381', fontSize: '12px', fontWeight: 600 },
                                        children: 'Price',
                                      }),
                                      (0, b.jsxs)(s.A, {
                                        variant: 'body2',
                                        sx: { color: '#212B36' },
                                        children: [
                                          '\u20b9',
                                          (null === e ||
                                          void 0 === e ||
                                          null === (l = e.course) ||
                                          void 0 === l
                                            ? void 0
                                            : l.price) || '0',
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, b.jsxs)(W.Ay, {
                                    item: !0,
                                    xs: 4,
                                    children: [
                                      (0, b.jsx)(s.A, {
                                        variant: 'body2',
                                        fontWeight: 'bold',
                                        sx: { color: '#637381', fontSize: '12px', fontWeight: 600 },
                                        children: 'Discount',
                                      }),
                                      (0, b.jsxs)(s.A, {
                                        variant: 'body2',
                                        sx: { color: '#212B36' },
                                        children: [
                                          '\u20b9',
                                          ((h =
                                            null === e ||
                                            void 0 === e ||
                                            null === (o = e.course) ||
                                            void 0 === o
                                              ? void 0
                                              : o.price),
                                          (v =
                                            (null === e || void 0 === e ? void 0 : e.total_price) ||
                                            '--'),
                                          !h || !v || h <= v ? 0 : (h - v).toFixed(2)),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, b.jsxs)(W.Ay, {
                                    item: !0,
                                    xs: 4,
                                    children: [
                                      (0, b.jsx)(s.A, {
                                        variant: 'body2',
                                        fontWeight: 'bold',
                                        sx: { color: '#637381', fontSize: '12px', fontWeight: 600 },
                                        children: 'Total Price',
                                      }),
                                      (0, b.jsxs)(s.A, {
                                        variant: 'body2',
                                        sx: { color: '#212B36' },
                                        children: [
                                          '\u20b9',
                                          (null === e || void 0 === e ? void 0 : e.total_price) ||
                                            '0',
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, b.jsxs)(W.Ay, {
                                container: !0,
                                spacing: 2,
                                sx: { mt: 2 },
                                children: [
                                  (0, b.jsxs)(W.Ay, {
                                    item: !0,
                                    xs: 12,
                                    sm: 4,
                                    children: [
                                      (0, b.jsx)(s.A, {
                                        variant: 'body2',
                                        fontWeight: 'bold',
                                        sx: { color: '#637381', fontSize: '12px', fontWeight: 600 },
                                        children: 'Payment Status',
                                      }),
                                      (0, b.jsx)(s.A, {
                                        variant: 'body2',
                                        children:
                                          null !== e && void 0 !== e && e.status
                                            ? e.status.charAt(0).toUpperCase() +
                                              e.status.slice(1).toLowerCase()
                                            : 'N/A',
                                      }),
                                    ],
                                  }),
                                  (0, b.jsxs)(W.Ay, {
                                    item: !0,
                                    xs: 12,
                                    sm: 4,
                                    children: [
                                      (0, b.jsx)(s.A, {
                                        variant: 'body2',
                                        fontWeight: 'bold',
                                        sx: { color: '#637381', fontSize: '12px', fontWeight: 600 },
                                        children: 'Paid At',
                                      }),
                                      (0, b.jsx)(s.A, {
                                        variant: 'body2',
                                        sx: { color: '#212B36' },
                                        children:
                                          null !== e && void 0 !== e && e.paid_at
                                            ? (0, w.A)(
                                                new Date(
                                                  null === e || void 0 === e ? void 0 : e.paid_at
                                                ),
                                                'dd/MM/yyyy'
                                              )
                                            : 'N/A',
                                      }),
                                    ],
                                  }),
                                  (0, b.jsxs)(W.Ay, {
                                    item: !0,
                                    xs: 12,
                                    sm: 4,
                                    children: [
                                      (0, b.jsx)(s.A, {
                                        variant: 'body2',
                                        fontWeight: 'bold',
                                        sx: { color: '#637381', fontSize: '12px', fontWeight: 600 },
                                        children: 'Billing Address',
                                      }),
                                      (0, b.jsxs)(s.A, {
                                        variant: 'body2',
                                        sx: { color: '#212B36' },
                                        children: [
                                          null === e ||
                                          void 0 === e ||
                                          null === (n = e.billing_address) ||
                                          void 0 === n
                                            ? void 0
                                            : n.full_name,
                                          ', ',
                                          null === e ||
                                          void 0 === e ||
                                          null === (a = e.billing_address) ||
                                          void 0 === a
                                            ? void 0
                                            : a.address,
                                          ',',
                                          null === e ||
                                          void 0 === e ||
                                          null === (d = e.billing_address) ||
                                          void 0 === d ||
                                          null === (c = d.state) ||
                                          void 0 === c
                                            ? void 0
                                            : c.name,
                                          ', ',
                                          null === e ||
                                          void 0 === e ||
                                          null === (x = e.billing_address) ||
                                          void 0 === x ||
                                          null === (u = x.country) ||
                                          void 0 === u
                                            ? void 0
                                            : u.name,
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      e.id
                    );
                  }),
              o > 0 &&
                (0, b.jsxs)(p.A, {
                  sx: { display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 5 },
                  children: [
                    (0, b.jsx)(m.A, {
                      count: o,
                      page: n,
                      onChange: (e, i) => {
                        a(i);
                      },
                      className: 'custom-pagination',
                    }),
                    ' ',
                  ],
                }),
            ],
          }),
        });
      }
      var D = t(49633),
        M = t(88887),
        E = t(16236),
        N = t(33546),
        B = t(38953);
      const I = (e) => {
        var i;
        let { materialData: t, page: o, setPage: n, total: a } = e;
        const d = (0, M.Q)('down', 'md'),
          [c, x] = (0, l.useState)(!1),
          [u, v] = (0, l.useState)({});
        return (0, b.jsxs)(b.Fragment, {
          children: [
            c && (0, b.jsx)(B.A, { open: c, setOpen: x, certificateData: u }),
            (null === t || void 0 === t ? void 0 : t.total) <= 0 &&
              (0, b.jsx)(N.A, { filled: !0, title: 'No Data', sx: { py: 10 } }),
            (0, b.jsx)(W.Ay, {
              container: !0,
              spacing: 2,
              mt: '5px',
              children:
                null === t || void 0 === t || null === (i = t.studentCertificates) || void 0 === i
                  ? void 0
                  : i.map((e, i) => {
                      var t, l;
                      return (0, b.jsx)(
                        W.Ay,
                        {
                          item: !0,
                          lg: 6,
                          md: 6,
                          xs: 12,
                          children:
                            (null === e || void 0 === e || null === (t = e.image) || void 0 === t
                              ? void 0
                              : t.url) &&
                            (0, b.jsxs)(h.A, {
                              sx: {
                                p: 2,
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                boxShadow: 'none',
                                border: '1px solid #F0F0F0',
                                '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.1)' },
                              },
                              children: [
                                (0, b.jsx)(s.A, {
                                  fontSize: 16,
                                  mb: 1,
                                  fontWeight: 600,
                                  noWrap: !0,
                                  children: null === e || void 0 === e ? void 0 : e.name,
                                }),
                                (0, b.jsx)(r.A, {
                                  children: (0, b.jsx)(E.A, {
                                    variant: 'soft',
                                    sx: {
                                      borderRadius: 3,
                                      px: 1,
                                      mb: 1,
                                      color: '#637381',
                                      textTransform: 'capitalize',
                                      backgroundColor: '#EAF1FF',
                                    },
                                    children: null === e || void 0 === e ? void 0 : e.type,
                                  }),
                                }),
                                (0, b.jsx)(r.A, {
                                  sx: {
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    mb: 1.5,
                                  },
                                  children: (0, b.jsx)(g.A, {
                                    alt: 'Certificate Preview',
                                    src:
                                      (null === e ||
                                      void 0 === e ||
                                      null === (l = e.image) ||
                                      void 0 === l
                                        ? void 0
                                        : l.url) || '/assets/images/placeholder.png',
                                    sx: {
                                      width: '100%',
                                      height: 'auto',
                                      objectFit: 'contain',
                                      borderRadius: 0.5,
                                    },
                                  }),
                                }),
                                (0, b.jsxs)(D.A, {
                                  fullWidth: d,
                                  sx: {
                                    border: '1px solid #919EAB52',
                                    backgroundColor: '#fff',
                                    color: '#000',
                                    fontWeight: 700,
                                    minWidth: 110,
                                    borderRadius: 1,
                                    px: 1,
                                    py: 2,
                                    '&:hover': { backgroundColor: '#fff' },
                                  },
                                  onClick: () => {
                                    var i;
                                    (i = e) && (x(!0), v(i));
                                  },
                                  variant: 'contained',
                                  size: 'small',
                                  children: ['Download Certificate', ' '],
                                }),
                              ],
                            }),
                        },
                        i
                      );
                    }),
            }),
          ],
        });
      };
      function R() {
        const e = (0, u.wA)(),
          { studentCertificates: i } = (0, u.d4)((e) => ({
            studentCertificates: e.student.studentCertificates,
            loading: e.student.loading,
          })),
          t = Math.ceil(((null === i || void 0 === i ? void 0 : i.total) || 0) / 8),
          o = (null === i || void 0 === i ? void 0 : i.total) || 0,
          n = Math.ceil(o / 8),
          [r, a] = (0, l.useState)(''),
          [d, c] = (0, l.useState)(1),
          [x, j] = (0, l.useState)(1);
        return (
          (0, l.useEffect)(() => {
            e((0, A.qM)({ search: r, page: d, limit: 8 }));
          }, [e, d, r]),
          (0, b.jsxs)(p.A, {
            spacing: 3,
            mb: 5,
            children: [
              (0, b.jsxs)(h.A, {
                sx: { p: 3, backgroundColor: '#F5F5F5' },
                children: [
                  (0, b.jsx)(v.A, {
                    sx: { width: '50%', borderRadius: 1, '& input': { py: 1.2 }, mb: 2 },
                    placeholder: 'Search...',
                    variant: 'outlined',
                    value: r,
                    onChange: (e) => {
                      a(e.target.value), c(1);
                    },
                  }),
                  0 === o
                    ? (0, b.jsxs)(p.A, {
                        sx: { justifyContent: 'center', alignItems: 'center', width: '100%' },
                        children: [
                          (0, b.jsx)(g.A, {
                            alt: 'no resource img',
                            src: f,
                            sx: { width: '150px', height: '236px' },
                          }),
                          (0, b.jsx)(s.A, {
                            sx: { color: '#637381', fontSize: '14px' },
                            children: 'No certificates available',
                          }),
                        ],
                      })
                    : (0, b.jsx)(I, { materialData: i, page: x, setPage: j, total: t }),
                ],
              }),
              o > 0 &&
                (0, b.jsx)(p.A, {
                  sx: {
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    mt: 5,
                    mb: 4,
                  },
                  children: (0, b.jsx)(m.A, {
                    count: n,
                    page: d,
                    onChange: (e, i) => {
                      c(i);
                    },
                    className: 'custom-pagination',
                  }),
                }),
            ],
          })
        );
      }
      var P = t(93848),
        H = t(12638);
      const L = [
        {
          value: 'profile',
          label: 'Profile',
          icon: (0, b.jsx)(d.A, { icon: 'solar:user-id-bold', width: 24 }),
        },
        {
          value: 'my-orders',
          label: 'My Orders',
          icon: (0, b.jsx)(d.A, { icon: 'solar:document-text-bold', width: 22 }),
        },
        {
          value: 'certificates',
          label: 'Certificates',
          icon: (0, b.jsx)(d.A, { icon: 'mdi:certificate', width: 24 }),
        },
        {
          value: 'resources',
          label: 'Resources',
          icon: (0, b.jsx)(d.A, { icon: 'solar:folder-with-files-bold', width: 22 }),
        },
      ];
      function O() {
        const { isMobile: e } = (0, x.Y0)(),
          i = (0, c.Mp)(),
          [t, d] = (0, l.useState)('profile'),
          u = (0, l.useCallback)((e, i) => {
            d(i);
          }, []);
        return (0, b.jsx)(r.A, {
          sx: { backgroundColor: '#EBEDF0', py: { xs: 4, md: 6 } },
          children: (0, b.jsx)(a.A, {
            maxWidth: !i.themeStretch && 'lg',
            sx: { px: { xs: 2, sm: 3, md: 4 } },
            children: (0, b.jsxs)(r.A, {
              sx: { display: 'flex', flexDirection: 'column', alignItems: 'center' },
              children: [
                (0, b.jsx)(s.A, {
                  sx: { fontWeight: 700, fontSize: '24px', mt: e ? 3 : 2, textAlign: 'center' },
                  children: 'Account',
                }),
                (0, b.jsxs)(r.A, {
                  sx: { width: '100%', maxWidth: 800, mt: 4 },
                  children: [
                    (0, b.jsx)(n.A, {
                      value: t,
                      onChange: u,
                      variant: 'scrollable',
                      scrollButtons: !0,
                      allowScrollButtonsMobile: !0,
                      sx: { mb: { xs: 3, md: 5 }, width: '100%' },
                      children: L.map((e) =>
                        (0, b.jsx)(
                          o.A,
                          {
                            label: e.label,
                            icon: e.icon,
                            value: e.value,
                            iconPosition: 'start',
                            sx: {
                              minHeight: 48,
                              px: { xs: 1, sm: 2 },
                              fontSize: { xs: '0.75rem', sm: '0.875rem' },
                            },
                          },
                          e.value
                        )
                      ),
                    }),
                    (0, b.jsxs)(r.A, {
                      sx: { mt: 2, width: '100%', px: { xs: 0, sm: 1 } },
                      children: [
                        'profile' === t && (0, b.jsx)(P.A, {}),
                        'security' === t && (0, b.jsx)(H.A, {}),
                        'resources' === t && (0, b.jsx)(y, {}),
                        'certificates' === t && (0, b.jsx)(R, {}),
                        'my-orders' === t && (0, b.jsx)(z, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        });
      }
      const T = function () {
        return (0, b.jsx)(O, {});
      };
    },
    90846: (e, i, t) => {
      t.d(i, { A: () => R });
      var l = t(96446),
        o = t(8555),
        n = t(74600),
        r = t(49633),
        s = t(60587),
        a = t(39336),
        d = t(94814),
        c = t(71716),
        x = t(90555),
        u = t(41132),
        h = t(77739),
        v = t(88446),
        p = t(94496),
        m = t(49161),
        f = t(98587),
        A = t(58168),
        g = t(65043),
        j = (t(30805), t(58387)),
        b = t(98610),
        y = t(34535),
        w = t(98206),
        C = t(15294),
        _ = t(86826),
        S = t(70579);
      const k = [
          'children',
          'className',
          'component',
          'componentsProps',
          'max',
          'renderSurplus',
          'slotProps',
          'spacing',
          'total',
          'variant',
        ],
        F = { small: -16, medium: null },
        W = (0, y.Ay)('div', {
          name: 'MuiAvatarGroup',
          slot: 'Root',
          overridesResolver: (e, i) => (0, A.A)({ [`& .${_.A.avatar}`]: i.avatar }, i.root),
        })((e) => {
          let { theme: i, ownerState: t } = e;
          const l = t.spacing && void 0 !== F[t.spacing] ? F[t.spacing] : -t.spacing;
          return {
            [`& .${C.A.root}`]: {
              border: `2px solid ${(i.vars || i).palette.background.default}`,
              boxSizing: 'content-box',
              marginLeft: null != l ? l : -8,
              '&:last-child': { marginLeft: 0 },
            },
            display: 'flex',
            flexDirection: 'row-reverse',
          };
        }),
        z = g.forwardRef(function (e, i) {
          var t;
          const l = (0, w.b)({ props: e, name: 'MuiAvatarGroup' }),
            {
              children: o,
              className: n,
              component: r = 'div',
              componentsProps: a = {},
              max: d = 5,
              renderSurplus: c,
              slotProps: x = {},
              spacing: u = 'medium',
              total: h,
              variant: v = 'circular',
            } = l,
            p = (0, f.A)(l, k);
          let m = d < 2 ? 2 : d;
          const y = (0, A.A)({}, l, { max: d, spacing: u, component: r, variant: v }),
            C = ((e) => {
              const { classes: i } = e;
              return (0, b.A)({ root: ['root'], avatar: ['avatar'] }, _.n, i);
            })(y),
            F = g.Children.toArray(o).filter((e) => g.isValidElement(e)),
            z = h || F.length;
          z === m && (m += 1), (m = Math.min(z + 1, m));
          const D = Math.min(F.length, m - 1),
            M = Math.max(z - m, z - D, 0),
            E = c ? c(M) : `+${M}`,
            N = null != (t = x.additionalAvatar) ? t : a.additionalAvatar;
          return (0, S.jsxs)(
            W,
            (0, A.A)({ as: r, ownerState: y, className: (0, j.A)(C.root, n), ref: i }, p, {
              children: [
                M
                  ? (0, S.jsx)(
                      s.A,
                      (0, A.A)({ variant: v }, N, {
                        className: (0, j.A)(C.avatar, null == N ? void 0 : N.className),
                        children: E,
                      })
                    )
                  : null,
                F.slice(0, D)
                  .reverse()
                  .map((e) =>
                    g.cloneElement(e, {
                      className: (0, j.A)(e.props.className, C.avatar),
                      variant: e.props.variant || v,
                    })
                  ),
              ],
            })
          );
        });
      var D = t(59229),
        M = t(13877),
        E = t(77804),
        N = t(86994),
        B = t(70074),
        I = t(40846);
      function R(e) {
        var i, t, f, A, g, j, b, y, w;
        let {
          folder: C,
          selected: k,
          onSelect: F,
          onDeleteRow: W,
          onEditRow: R,
          sx: P,
          isDeleteAllowed: H,
          isUpdateAllowed: L,
          ...O
        } = e;
        const T = (0, D.C)(),
          V = (0, I.f)(),
          $ = (0, D.C)(),
          { role: Y } = (0, M.B)(),
          G = (0, S.jsx)(n.A, {
            direction: 'row',
            alignItems: 'center',
            sx: { top: 8, right: 8, position: 'absolute' },
            children:
              'super_admin' === Y || 'member' === Y
                ? (0, S.jsxs)(S.Fragment, {
                    children: [
                      (null === C || void 0 === C ? void 0 : C.is_external_url) &&
                        (0, S.jsx)(h.A, {
                          title: 'View',
                          children: (0, S.jsxs)('a', {
                            href: null === C || void 0 === C ? void 0 : C.external_url,
                            target: '_blank',
                            rel: 'noreferrer',
                            children: [
                              (0, S.jsx)(x.A, {
                                fontSize: 'medium',
                                sx: { color: 'black', mt: 0.5 },
                              }),
                              ' ',
                            ],
                          }),
                        }),
                      (0, S.jsx)(c.A, {
                        color: V.open ? 'inherit' : 'default',
                        onClick: V.onOpen,
                        children: (0, S.jsx)(E.A, { icon: 'eva:more-vertical-fill' }),
                      }),
                    ],
                  })
                : (0, S.jsx)(h.A, {
                    title: null !== C && void 0 !== C && C.is_external_url ? 'View' : 'Download',
                    children:
                      null !== C && void 0 !== C && C.is_external_url
                        ? (0, S.jsxs)(v.A, {
                            href: null === C || void 0 === C ? void 0 : C.external_url,
                            target: '_blank',
                            rel: 'noreferrer',
                            sx: {
                              display: 'flex',
                              alignItems: 'center',
                              textDecoration: 'underline',
                              color: '#1A447B',
                              fontSize: '12px',
                              fontWeight: 400,
                              '&:hover': { textDecoration: 'underline' },
                            },
                            children: [
                              (0, S.jsx)(p.A, {
                                component: 'span',
                                sx: { marginRight: 1, mt: 1, textDecoration: 'inherit' },
                                children: 'Open Link',
                              }),
                              (0, S.jsx)(x.A, {
                                fontSize: 'medium',
                                sx: { mt: 1, color: '#637381' },
                              }),
                            ],
                          })
                        : (0, S.jsx)('a', {
                            href:
                              null === C ||
                              void 0 === C ||
                              null === (i = C.file_url) ||
                              void 0 === i
                                ? void 0
                                : i.url,
                            target: '_blank',
                            rel: 'noreferrer',
                            style: { textDecoration: 'none', color: 'black' },
                            children: (0, S.jsx)(c.A, {
                              color: 'inherit',
                              sx: {
                                backgroundColor: '#F0F6FF',
                                '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.08)' },
                              },
                              children: (0, S.jsx)(E.A, {
                                icon: 'material-symbols:download-sharp',
                                sx: { width: 30, height: 30 },
                              }),
                            }),
                          }),
                  }),
          }),
          U = (0, S.jsxs)(S.Fragment, {
            children: [
              'video' === (null === C || void 0 === C ? void 0 : C.file_type) &&
                (0, S.jsx)('a', {
                  href:
                    null === C || void 0 === C || null === (t = C.file_url) || void 0 === t
                      ? void 0
                      : t.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, S.jsx)(l.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_video.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'pdf' === (null === C || void 0 === C ? void 0 : C.file_type) &&
                (0, S.jsx)('a', {
                  href:
                    null === C || void 0 === C || null === (f = C.file_url) || void 0 === f
                      ? void 0
                      : f.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, S.jsx)(l.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_pdf.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'image' === (null === C || void 0 === C ? void 0 : C.file_type) &&
                (0, S.jsx)('a', {
                  href:
                    null === C || void 0 === C || null === (A = C.file_url) || void 0 === A
                      ? void 0
                      : A.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, S.jsx)(l.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_img.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'audio' === (null === C || void 0 === C ? void 0 : C.file_type) &&
                (0, S.jsx)('a', {
                  href:
                    null === C || void 0 === C || null === (g = C.file_url) || void 0 === g
                      ? void 0
                      : g.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, S.jsx)(l.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_audio.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              'general' === (null === C || void 0 === C ? void 0 : C.file_type) &&
                (0, S.jsx)('a', {
                  href:
                    null === C || void 0 === C || null === (j = C.file_url) || void 0 === j
                      ? void 0
                      : j.url,
                  target: '_blank',
                  rel: 'noreferrer',
                  children: (0, S.jsx)(l.A, {
                    component: 'img',
                    src: '/assets/icons/files/ic_document.svg',
                    sx: { width: 36, height: 36 },
                  }),
                }),
              !(null !== C && void 0 !== C && C.file_type) &&
                (0, S.jsx)(h.A, {
                  title: null === C || void 0 === C ? void 0 : C.external_url,
                  children:
                    null !== C && void 0 !== C && C.external_url
                      ? (0, S.jsx)('a', {
                          href: null === C || void 0 === C ? void 0 : C.external_url,
                          target: '_blank',
                          rel: 'noreferrer',
                          children: (0, S.jsx)(m.A, {
                            sx: { width: 36, height: 36, color: '#3F51B5' },
                          }),
                        })
                      : (0, S.jsx)(m.A, { sx: { width: 36, height: 36, color: '#3F51B5' } }),
                }),
            ],
          }),
          q = (0, S.jsx)(N.A, { variant: 'subtitle1', line: 2, children: C.title }),
          Q = (0, S.jsx)(z, {
            max: 3,
            sx: {
              [`& .${_.A.avatar}`]: { width: 24, height: 24, '&:first-of-type': { fontSize: 12 } },
            },
            children:
              null === (b = C.shared) || void 0 === b
                ? void 0
                : b.map((e) => (0, S.jsx)(s.A, { alt: e.name, src: e.avatarUrl }, e.id)),
          });
        return (0, S.jsxs)(S.Fragment, {
          children: [
            (0, S.jsxs)(n.A, {
              component: o.A,
              variant: 'outlined',
              spacing: 1,
              alignItems: 'flex-start',
              sx: {
                p: 2.5,
                maxWidth: 222,
                borderRadius: 2,
                bgcolor: '#FFFFFF',
                cursor: 'pointer',
                position: 'relative',
                ...((T.value || k) && {
                  bgcolor: 'background.paper',
                  boxShadow: (e) => e.customShadows.z20,
                }),
                ...P,
              },
              ...O,
              children: [
                (0, S.jsx)(l.A, { onMouseEnter: T.onTrue, onMouseLeave: T.onFalse, children: U }),
                G,
                q,
                !(
                  null === C ||
                  void 0 === C ||
                  null === (y = C.shared) ||
                  void 0 === y ||
                  !y.length
                ) && Q,
              ],
            }),
            (0, S.jsxs)(I.A, {
              open: V.open,
              onClose: V.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: [
                !(null !== C && void 0 !== C && C.is_external_url) &&
                  (0, S.jsx)('a', {
                    href:
                      null === C || void 0 === C || null === (w = C.file_url) || void 0 === w
                        ? void 0
                        : w.url,
                    target: '_blank',
                    rel: 'noreferrer',
                    style: { textDecoration: 'none', color: 'black' },
                    children: (0, S.jsxs)(d.A, { children: [(0, S.jsx)(u.A, {}), 'Download'] }),
                  }),
                (0, S.jsx)(h.A, {
                  title: L ? 'Edit' : "You don't have permission",
                  children: (0, S.jsx)('span', {
                    children: (0, S.jsxs)(d.A, {
                      disabled: !L,
                      onClick: () => {
                        V.onClose(), R();
                      },
                      children: [(0, S.jsx)(E.A, { icon: 'solar:pen-bold' }), 'Edit'],
                    }),
                  }),
                }),
                (0, S.jsx)(a.A, { sx: { borderStyle: 'dashed' } }),
                (0, S.jsx)(h.A, {
                  title: H ? 'Delete' : "You don't have permission",
                  children: (0, S.jsx)('span', {
                    children: (0, S.jsxs)(d.A, {
                      disabled: !H,
                      onClick: () => {
                        W(), V.onClose();
                      },
                      sx: { color: 'error.main' },
                      children: [(0, S.jsx)(E.A, { icon: 'solar:trash-bin-trash-bold' }), 'Delete'],
                    }),
                  }),
                }),
              ],
            }),
            (0, S.jsx)(B.T, {
              open: $.value,
              onClose: $.onFalse,
              title: 'Delete',
              content: 'Are you sure want to delete?',
              action: (0, S.jsx)(r.A, { variant: 'contained', color: 'error', children: 'Delete' }),
            }),
          ],
        });
      }
    },
    49161: (e, i, t) => {
      var l = t(24994);
      i.A = void 0;
      var o = l(t(40039)),
        n = t(70579);
      i.A = (0, o.default)(
        (0, n.jsx)('path', {
          d: 'M2 12.5C2 9.46 4.46 7 7.5 7H18c2.21 0 4 1.79 4 4s-1.79 4-4 4H9.5C8.12 15 7 13.88 7 12.5S8.12 10 9.5 10H17v2H9.41c-.55 0-.55 1 0 1H18c1.1 0 2-.9 2-2s-.9-2-2-2H7.5C5.57 9 4 10.57 4 12.5S5.57 16 7.5 16H17v2H7.5C4.46 18 2 15.54 2 12.5',
        }),
        'Attachment'
      );
    },
    90555: (e, i, t) => {
      var l = t(24994);
      i.A = void 0;
      var o = l(t(40039)),
        n = t(70579);
      i.A = (0, o.default)(
        (0, n.jsx)('path', {
          d: 'M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3z',
        }),
        'Launch'
      );
    },
  },
]);
//# sourceMappingURL=5132.069257ae.chunk.js.map
