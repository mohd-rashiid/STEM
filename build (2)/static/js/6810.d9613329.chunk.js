'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [6810],
  {
    86810: (i, e, l) => {
      l.r(e), l.d(e, { default: () => _ });
      var n = l(65043),
        d = l(73216),
        t = l(79456),
        r = l(19252),
        o = l(96446),
        a = l(97334),
        s = l(74600),
        v = l(94496),
        c = l(39336),
        u = l(68903),
        h = l(12110),
        x = l(22590),
        m = l(30743),
        A = l(59799),
        p = l(16236),
        g = l(29070),
        j = l(83858),
        f = l(70579);
      function _() {
        var i, e, l, _, y, b, w, D, I, E, F, P, S, k, R, C;
        const { id: O } = (0, d.g)(),
          L = (0, t.wA)(),
          N = (0, g.Mp)(),
          { singleVeiwData: V, loading: W } = (0, t.d4)((i) => ({
            loading: i.registrations.loading,
            singleVeiwData: i.registrations.singleVeiwData,
          }));
        (0, n.useEffect)(() => {
          const i = { Id: O, dispatch: L };
          L((0, A.dP)(i));
        }, [L, O]);
        const {
            amount: G,
            is_paid: M,
            other_product: T,
            custom_field_data: $,
            payment_transaction_id: B,
            is_payment_required: U,
          } = V,
          q = (i) => {
            var e;
            const l =
              null === $ || void 0 === $
                ? void 0
                : $.find((e) => {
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
          (null !== V && void 0 !== V && null !== (_ = V.country) && void 0 !== _ && _._id) ||
            null === z ||
            void 0 === z ||
            z.push({
              title: 'Other Country',
              value: null === V || void 0 === V ? void 0 : V.other_country,
            }),
          (null !== V && void 0 !== V && null !== (y = V.state) && void 0 !== y && y._id) ||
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
              (0, f.jsxs)(r.A, {
                maxWidth: !N.themeStretch && 'xl',
                children: [
                  (0, f.jsx)(j.A, {
                    heading: 'Registration Details',
                    links: [
                      { name: 'Dashboard', href: x.f.dashboard.root },
                      { name: 'Registrations', href: x.f.dashboard.registrations_partner },
                      { name: 'Registration View' },
                    ],
                    sx: { mb: { xs: 3, md: 5 } },
                  }),
                  W
                    ? (0, f.jsx)(o.A, {
                        display: 'flex',
                        justifyContent: 'center',
                        children: (0, f.jsx)(a.A, { color: 'warning' }),
                      })
                    : (0, f.jsxs)(s.A, {
                        children: [
                          (0, f.jsx)(v.A, { children: 'Other Product' }),
                          (0, f.jsx)(v.A, {
                            sx: { fontWeight: 'bold', marginTop: '10px' },
                            children: (null === T || void 0 === T ? void 0 : T.title) || 'N/A',
                          }),
                          (0, f.jsx)(c.A, { sx: { marginTop: '15px' } }),
                          (0, f.jsxs)(u.Ay, {
                            container: !0,
                            spacing: 3,
                            sx: { mt: 1 },
                            children: [
                              (0, f.jsx)(u.Ay, {
                                item: !0,
                                xs: 12,
                                md: 6,
                                p: 3,
                                children: (0, f.jsxs)(h.A, {
                                  sx: { padding: 4 },
                                  children: [
                                    null === T ||
                                    void 0 === T ||
                                    null === (w = T.form_data_fields) ||
                                    void 0 === w
                                      ? void 0
                                      : w.map((i, e) => {
                                          var l, n, d;
                                          return (0, f.jsx)(f.Fragment, {
                                            children:
                                              'ADDRESS_FIELDS' !==
                                                (null === i || void 0 === i
                                                  ? void 0
                                                  : i.default_field) &&
                                              (0, f.jsxs)(
                                                s.A,
                                                {
                                                  direction: 'row',
                                                  alignItems: 'center',
                                                  mb: 2,
                                                  children: [
                                                    (0, f.jsx)(v.A, {
                                                      variant: 'body2',
                                                      color: 'grey',
                                                      sx: { flexBasis: '30%' },
                                                      children:
                                                        ((null === i || void 0 === i
                                                          ? void 0
                                                          : i.default_field) &&
                                                          ((d =
                                                            null === i || void 0 === i
                                                              ? void 0
                                                              : i.default_field),
                                                          d.charAt(0).toUpperCase() +
                                                            d.slice(1).toLowerCase())) ||
                                                        (null ===
                                                          (l = q(
                                                            null === i || void 0 === i
                                                              ? void 0
                                                              : i.custom_field
                                                          )) || void 0 === l
                                                          ? void 0
                                                          : l.title),
                                                    }),
                                                    (0, f.jsx)(v.A, {
                                                      variant: 'body2',
                                                      color: 'black',
                                                      sx: { flexGrow: 1, textAlign: 'right' },
                                                      children:
                                                        H(
                                                          null === i || void 0 === i
                                                            ? void 0
                                                            : i.default_field
                                                        ) ||
                                                        (null ===
                                                          (n = q(
                                                            null === i || void 0 === i
                                                              ? void 0
                                                              : i.custom_field
                                                          )) || void 0 === n
                                                          ? void 0
                                                          : n.value) ||
                                                        '-----',
                                                    }),
                                                  ],
                                                },
                                                e
                                              ),
                                          });
                                        }),
                                    null === T ||
                                    void 0 === T ||
                                    null === (D = T.form_data_fields) ||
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
                                                          s.A,
                                                          {
                                                            direction: 'row',
                                                            alignItems: 'center',
                                                            mb: 2,
                                                            children: [
                                                              (0, f.jsx)(v.A, {
                                                                variant: 'body2',
                                                                color: 'grey',
                                                                sx: { flexBasis: '30%' },
                                                                children:
                                                                  null === i || void 0 === i
                                                                    ? void 0
                                                                    : i.title,
                                                              }),
                                                              (0, f.jsx)(v.A, {
                                                                variant: 'body2',
                                                                color: 'black',
                                                                sx: {
                                                                  flexGrow: 1,
                                                                  textAlign: 'right',
                                                                },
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
                              (0, f.jsx)(u.Ay, {
                                item: !0,
                                xs: 12,
                                md: 5,
                                children: (0, f.jsxs)(s.A, {
                                  spacing: 1,
                                  children: [
                                    U &&
                                      (0, f.jsxs)(h.A, {
                                        sx: {
                                          px: 3,
                                          py: 1.5,
                                          background: 'linear-gradient(to right, #5485EF, #7FA8F3)',
                                          color: 'white',
                                        },
                                        children: [
                                          (0, f.jsx)(v.A, {
                                            variant: 'body2',
                                            sx: { mb: 2, fontWeight: 'bold' },
                                            children: 'Payment Details',
                                          }),
                                          (0, f.jsxs)(s.A, {
                                            direction: 'row',
                                            alignItems: 'center',
                                            mb: 1,
                                            children: [
                                              (0, f.jsx)(v.A, {
                                                variant: 'body2',
                                                width: '40%',
                                                children: 'Amount',
                                              }),
                                              (0, f.jsxs)(v.A, { children: ['\u20b9', G] }),
                                            ],
                                          }),
                                          (0, f.jsxs)(s.A, {
                                            direction: 'row',
                                            alignItems: 'center',
                                            mb: 1,
                                            children: [
                                              (0, f.jsx)(v.A, {
                                                variant: 'body2',
                                                width: '40%',
                                                children: 'Payment Status',
                                              }),
                                              (0, f.jsx)(o.A, {
                                                children: (0, f.jsx)(p.A, {
                                                  variant: 'filled',
                                                  color: M ? 'success' : 'error',
                                                  sx: { borderRadius: '50px', px: 2 },
                                                  children: M ? 'Paid' : 'Unpaid',
                                                }),
                                              }),
                                            ],
                                          }),
                                          B &&
                                            (0, f.jsxs)(s.A, {
                                              direction: 'row',
                                              alignItems: 'center',
                                              children: [
                                                (0, f.jsx)(v.A, {
                                                  variant: 'body2',
                                                  width: '40%',
                                                  children: 'Payment ID',
                                                }),
                                                (0, f.jsx)(v.A, { children: B }),
                                              ],
                                            }),
                                        ],
                                      }),
                                    (null === V || void 0 === V ? void 0 : V.partner) &&
                                      (0, f.jsxs)(h.A, {
                                        sx: {
                                          px: 3,
                                          py: 1.5,
                                          background: 'linear-gradient(to right, #5485EF, #7FA8F3)',
                                          color: 'white',
                                        },
                                        children: [
                                          (0, f.jsx)(v.A, {
                                            variant: 'body2',
                                            sx: { mb: 2, fontWeight: 'bold' },
                                            children: 'Partner Details',
                                          }),
                                          (0, f.jsxs)(s.A, {
                                            direction: 'row',
                                            alignItems: 'center',
                                            mb: 1,
                                            children: [
                                              (0, f.jsx)(v.A, {
                                                variant: 'body2',
                                                width: '40%',
                                                children: 'Name',
                                              }),
                                              (0, f.jsx)(v.A, {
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
                                          (0, f.jsxs)(s.A, {
                                            direction: 'row',
                                            alignItems: 'center',
                                            mb: 1,
                                            children: [
                                              (0, f.jsx)(v.A, {
                                                variant: 'body2',
                                                width: '40%',
                                                children: 'Type',
                                              }),
                                              (0, f.jsxs)(v.A, {
                                                sx: {
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  gap: 1,
                                                },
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
                                                  null === (P = F.partner_type) ||
                                                  void 0 === P
                                                    ? void 0
                                                    : P._id) &&
                                                    (0, f.jsx)(p.A, {
                                                      variant: 'filled',
                                                      color: 'primary',
                                                      children:
                                                        null === V ||
                                                        void 0 === V ||
                                                        null === (S = V.partner) ||
                                                        void 0 === S ||
                                                        null === (k = S.partner_type) ||
                                                        void 0 === k
                                                          ? void 0
                                                          : k.title,
                                                    }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, f.jsxs)(s.A, {
                                            direction: 'row',
                                            alignItems: 'center',
                                            mb: 1,
                                            children: [
                                              (0, f.jsx)(v.A, {
                                                variant: 'body2',
                                                width: '40%',
                                                children: 'Email',
                                              }),
                                              (0, f.jsx)(v.A, {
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
                                          (0, f.jsxs)(s.A, {
                                            direction: 'row',
                                            alignItems: 'center',
                                            children: [
                                              (0, f.jsx)(v.A, {
                                                variant: 'body2',
                                                width: '40%',
                                                children: 'Partner ID',
                                              }),
                                              (0, f.jsx)(v.A, {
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
              }),
            ],
          })
        );
      }
    },
  },
]);
//# sourceMappingURL=6810.d9613329.chunk.js.map
