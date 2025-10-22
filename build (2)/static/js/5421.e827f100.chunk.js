'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [5421],
  {
    85421: (i, e, l) => {
      l.r(e), l.d(e, { default: () => y });
      var d = l(65043),
        n = l(73216),
        t = l(79456),
        r = l(94496),
        o = l(19252),
        a = l(96446),
        s = l(97334),
        v = l(68903),
        u = l(39336),
        c = l(12110),
        h = l(74600),
        x = l(22590),
        m = l(30743),
        A = l(59799),
        g = l(16236),
        p = l(29070),
        j = l(83858),
        f = l(70579);
      function y() {
        var i, e, l, y, _, b, w, D, I, E, F, k, S, P, R, C;
        const { id: L } = (0, n.g)(),
          M = (0, t.wA)(),
          O = (0, p.Mp)(),
          { singleVeiwData: V, loading: G } = (0, t.d4)((i) => ({
            loading: i.registrations.loading,
            singleVeiwData: i.registrations.singleVeiwData,
          }));
        if (
          ((0, d.useEffect)(() => {
            const i = { Id: L, dispatch: M };
            M((0, A.dP)(i));
          }, [M, L]),
          !V)
        )
          return (0, f.jsx)(r.A, { children: 'Loading...' });
        const {
            amount: N,
            is_paid: W,
            other_product: $,
            custom_field_data: B,
            payment_transaction_id: T,
            is_payment_required: U,
          } = V,
          q = (i) => {
            var e;
            const l =
              null === B || void 0 === B
                ? void 0
                : B.find((e) => {
                    var l;
                    return (
                      (null === e || void 0 === e || null === (l = e.custom_field) || void 0 === l
                        ? void 0
                        : l._id) === i
                    );
                  });
            return {
              title:
                null === l || void 0 === l || null === (e = l.custom_field) || void 0 === e
                  ? void 0
                  : e.title,
              value: null === l || void 0 === l ? void 0 : l.value,
            };
          },
          H = (i) => {
            switch (i) {
              case 'NAME':
                return null === V || void 0 === V ? void 0 : V.name;
              case 'PHONE':
                return `${null !== V && void 0 !== V && V.country_code ? `+${null === V || void 0 === V ? void 0 : V.country_code}` : ''} ${null === V || void 0 === V ? void 0 : V.phone}`;
              case 'EMAIL':
                return null === V || void 0 === V ? void 0 : V.email;
              case 'GRADE':
                return null === V || void 0 === V ? void 0 : V.grade;
              default:
                return '';
            }
          },
          z = [
            {
              title: 'Country',
              value:
                (null === V || void 0 === V || null === (i = V.country) || void 0 === i
                  ? void 0
                  : i.name) || '------',
            },
            {
              title: 'State',
              value:
                (null === V || void 0 === V || null === (e = V.state) || void 0 === e
                  ? void 0
                  : e.name) || '------',
            },
            {
              title: 'District',
              value:
                (null === V || void 0 === V || null === (l = V.district) || void 0 === l
                  ? void 0
                  : l.name) || '------',
            },
          ];
        return (
          (null !== V && void 0 !== V && null !== (y = V.country) && void 0 !== y && y._id) ||
            null === z ||
            void 0 === z ||
            z.push({
              title: 'Other Country',
              value: null === V || void 0 === V ? void 0 : V.other_country,
            }),
          (null !== V && void 0 !== V && null !== (_ = V.state) && void 0 !== _ && _._id) ||
            null === z ||
            void 0 === z ||
            z.push({
              title: 'Other State',
              value: null === V || void 0 === V ? void 0 : V.other_state,
            }),
          (null !== V && void 0 !== V && null !== (b = V.district) && void 0 !== b && b._id) ||
            null === z ||
            void 0 === z ||
            z.push({
              title: 'Other District',
              value: null === V || void 0 === V ? void 0 : V.other_district,
            }),
          (0, f.jsxs)(f.Fragment, {
            children: [
              (0, f.jsx)(m.t, { title: 'Registration Details' }),
              (0, f.jsxs)(o.A, {
                maxWidth: !O.themeStretch && 'xl',
                children: [
                  (0, f.jsx)(j.A, {
                    heading: 'Registration Details',
                    links: [
                      { name: 'Dashboard', href: x.f.dashboard.root },
                      { name: 'Registrations', href: x.f.dashboard.registrations },
                      { name: 'Registration View' },
                    ],
                    sx: { mb: { xs: 3, md: 5 } },
                  }),
                  G
                    ? (0, f.jsx)(a.A, {
                        display: 'flex',
                        justifyContent: 'center',
                        children: (0, f.jsx)(s.A, { color: 'warning' }),
                      })
                    : (0, f.jsxs)(v.Ay, {
                        container: !0,
                        spacing: 3,
                        children: [
                          (0, f.jsx)(u.A, { sx: { marginTop: '15px' } }),
                          (0, f.jsx)(v.Ay, {
                            item: !0,
                            xs: 12,
                            md: 6,
                            children: (0, f.jsxs)(c.A, {
                              sx: { padding: 4 },
                              children: [
                                null === $ ||
                                void 0 === $ ||
                                null === (w = $.form_data_fields) ||
                                void 0 === w
                                  ? void 0
                                  : w.map((i, e) => {
                                      var l, d, n;
                                      return (0, f.jsx)(f.Fragment, {
                                        children:
                                          'ADDRESS_FIELDS' !==
                                            (null === i || void 0 === i
                                              ? void 0
                                              : i.default_field) &&
                                          (0, f.jsxs)(
                                            h.A,
                                            {
                                              direction: 'row',
                                              alignItems: 'center',
                                              mb: 2,
                                              children: [
                                                (0, f.jsx)(r.A, {
                                                  variant: 'body2',
                                                  color: 'grey',
                                                  sx: { flexBasis: '30%' },
                                                  children:
                                                    ((null === i || void 0 === i
                                                      ? void 0
                                                      : i.default_field) &&
                                                      ((n =
                                                        null === i || void 0 === i
                                                          ? void 0
                                                          : i.default_field),
                                                      n.charAt(0).toUpperCase() +
                                                        n.slice(1).toLowerCase())) ||
                                                    (null ===
                                                      (l = q(
                                                        null === i || void 0 === i
                                                          ? void 0
                                                          : i.custom_field
                                                      )) || void 0 === l
                                                      ? void 0
                                                      : l.title),
                                                }),
                                                (0, f.jsx)(r.A, {
                                                  variant: 'body2',
                                                  color:
                                                    'dark' !==
                                                      (null === O || void 0 === O
                                                        ? void 0
                                                        : O.themeMode) && 'black',
                                                  sx: { flexGrow: 1, textAlign: 'right' },
                                                  children:
                                                    H(
                                                      null === i || void 0 === i
                                                        ? void 0
                                                        : i.default_field
                                                    ) ||
                                                    (null ===
                                                      (d = q(
                                                        null === i || void 0 === i
                                                          ? void 0
                                                          : i.custom_field
                                                      )) || void 0 === d
                                                      ? void 0
                                                      : d.value) ||
                                                    '-----',
                                                }),
                                              ],
                                            },
                                            e
                                          ),
                                      });
                                    }),
                                null === $ ||
                                void 0 === $ ||
                                null === (D = $.form_data_fields) ||
                                void 0 === D
                                  ? void 0
                                  : D.map((i) =>
                                      (0, f.jsx)(f.Fragment, {
                                        children:
                                          'ADDRESS_FIELDS' ===
                                            (null === i || void 0 === i
                                              ? void 0
                                              : i.default_field) &&
                                          (0, f.jsx)(f.Fragment, {
                                            children:
                                              null === z || void 0 === z
                                                ? void 0
                                                : z.map((i, e) =>
                                                    (0, f.jsxs)(
                                                      h.A,
                                                      {
                                                        direction: 'row',
                                                        alignItems: 'center',
                                                        mb: 2,
                                                        children: [
                                                          (0, f.jsx)(r.A, {
                                                            variant: 'body2',
                                                            color: 'grey',
                                                            sx: { flexBasis: '30%' },
                                                            children:
                                                              null === i || void 0 === i
                                                                ? void 0
                                                                : i.title,
                                                          }),
                                                          (0, f.jsx)(r.A, {
                                                            variant: 'body2',
                                                            color:
                                                              'dark' !==
                                                                (null === O || void 0 === O
                                                                  ? void 0
                                                                  : O.themeMode) && 'black',
                                                            sx: { flexGrow: 1, textAlign: 'right' },
                                                            children:
                                                              null === i || void 0 === i
                                                                ? void 0
                                                                : i.value,
                                                          }),
                                                        ],
                                                      },
                                                      e
                                                    )
                                                  ),
                                          }),
                                      })
                                    ),
                              ],
                            }),
                          }),
                          (0, f.jsx)(v.Ay, {
                            item: !0,
                            xs: 12,
                            md: 5,
                            children: (0, f.jsxs)(h.A, {
                              spacing: 1,
                              children: [
                                U &&
                                  (0, f.jsxs)(c.A, {
                                    sx: {
                                      px: 3,
                                      py: 1.5,
                                      background: 'linear-gradient(to right, #5485EF, #7FA8F3)',
                                      color: 'white',
                                    },
                                    children: [
                                      (0, f.jsx)(r.A, {
                                        variant: 'body2',
                                        sx: { mb: 2, fontWeight: 'bold' },
                                        children: 'Payment Details',
                                      }),
                                      (0, f.jsxs)(h.A, {
                                        direction: 'row',
                                        alignItems: 'center',
                                        mb: 1,
                                        children: [
                                          (0, f.jsx)(r.A, {
                                            variant: 'body2',
                                            width: '40%',
                                            children: 'Amount',
                                          }),
                                          (0, f.jsxs)(r.A, { children: ['\u20b9', N] }),
                                        ],
                                      }),
                                      (0, f.jsxs)(h.A, {
                                        direction: 'row',
                                        alignItems: 'center',
                                        mb: 1,
                                        children: [
                                          (0, f.jsx)(r.A, {
                                            variant: 'body2',
                                            width: '40%',
                                            children: 'Payment Status',
                                          }),
                                          (0, f.jsx)(a.A, {
                                            children: (0, f.jsx)(g.A, {
                                              variant: 'filled',
                                              color: W ? 'success' : 'error',
                                              sx: { borderRadius: '50px', px: 2 },
                                              children: W ? 'Paid' : 'Unpaid',
                                            }),
                                          }),
                                        ],
                                      }),
                                      T &&
                                        (0, f.jsxs)(h.A, {
                                          direction: 'row',
                                          alignItems: 'center',
                                          children: [
                                            (0, f.jsx)(r.A, {
                                              variant: 'body2',
                                              width: '40%',
                                              children: 'Payment ID',
                                            }),
                                            (0, f.jsx)(r.A, { children: T }),
                                          ],
                                        }),
                                    ],
                                  }),
                                (null === V || void 0 === V ? void 0 : V.partner) &&
                                  (0, f.jsxs)(c.A, {
                                    sx: {
                                      px: 3,
                                      py: 1.5,
                                      background: 'linear-gradient(to right, #5485EF, #7FA8F3)',
                                      color: 'white',
                                    },
                                    children: [
                                      (0, f.jsx)(r.A, {
                                        variant: 'body2',
                                        sx: { mb: 2, fontWeight: 'bold' },
                                        children: 'Partner Details',
                                      }),
                                      (0, f.jsxs)(h.A, {
                                        direction: 'row',
                                        alignItems: 'center',
                                        mb: 1,
                                        children: [
                                          (0, f.jsx)(r.A, {
                                            variant: 'body2',
                                            width: '40%',
                                            children: 'Name',
                                          }),
                                          (0, f.jsx)(r.A, {
                                            children:
                                              null === V ||
                                              void 0 === V ||
                                              null === (I = V.partner) ||
                                              void 0 === I
                                                ? void 0
                                                : I.name,
                                          }),
                                        ],
                                      }),
                                      (0, f.jsxs)(h.A, {
                                        direction: 'row',
                                        alignItems: 'center',
                                        mb: 1,
                                        children: [
                                          (0, f.jsx)(r.A, {
                                            variant: 'body2',
                                            width: '40%',
                                            children: 'Type',
                                          }),
                                          (0, f.jsxs)(r.A, {
                                            sx: { display: 'flex', alignItems: 'center', gap: 1 },
                                            children: [
                                              ((i) => {
                                                switch (i) {
                                                  case 'country_head':
                                                    return 'Partner';
                                                  case 'sub_head':
                                                    return 'Sub Partner';
                                                  default:
                                                    return null === i || void 0 === i
                                                      ? void 0
                                                      : i.replace('_', ' ');
                                                }
                                              })(
                                                null === V ||
                                                  void 0 === V ||
                                                  null === (E = V.partner) ||
                                                  void 0 === E
                                                  ? void 0
                                                  : E.type
                                              ),
                                              (null === V ||
                                              void 0 === V ||
                                              null === (F = V.partner) ||
                                              void 0 === F ||
                                              null === (k = F.partner_type) ||
                                              void 0 === k
                                                ? void 0
                                                : k._id) &&
                                                (0, f.jsx)(g.A, {
                                                  variant: 'filled',
                                                  color: 'primary',
                                                  children:
                                                    null === V ||
                                                    void 0 === V ||
                                                    null === (S = V.partner) ||
                                                    void 0 === S ||
                                                    null === (P = S.partner_type) ||
                                                    void 0 === P
                                                      ? void 0
                                                      : P.title,
                                                }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, f.jsxs)(h.A, {
                                        direction: 'row',
                                        alignItems: 'center',
                                        mb: 1,
                                        children: [
                                          (0, f.jsx)(r.A, {
                                            variant: 'body2',
                                            width: '40%',
                                            children: 'Email',
                                          }),
                                          (0, f.jsx)(r.A, {
                                            children:
                                              null === V ||
                                              void 0 === V ||
                                              null === (R = V.partner) ||
                                              void 0 === R
                                                ? void 0
                                                : R.email,
                                          }),
                                        ],
                                      }),
                                      (0, f.jsxs)(h.A, {
                                        direction: 'row',
                                        alignItems: 'center',
                                        children: [
                                          (0, f.jsx)(r.A, {
                                            variant: 'body2',
                                            width: '40%',
                                            children: 'Partner ID',
                                          }),
                                          (0, f.jsx)(r.A, {
                                            children:
                                              null === V ||
                                              void 0 === V ||
                                              null === (C = V.partner) ||
                                              void 0 === C
                                                ? void 0
                                                : C.partner_code,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                          }),
                        ],
                      }),
                ],
              }),
            ],
          })
        );
      }
    },
  },
]);
//# sourceMappingURL=5421.e827f100.chunk.js.map
