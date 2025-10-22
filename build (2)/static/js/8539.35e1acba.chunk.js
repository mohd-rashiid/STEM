'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [8539],
  {
    18539: (e, t, a) => {
      a.r(t), a.d(t, { default: () => G });
      var l = a(86178),
        o = a.n(l),
        n = a(53536),
        r = a(62378),
        i = a(84575),
        s = a(65043),
        d = a(79456),
        c = a(12110),
        u = a(71806),
        h = a(49633),
        v = a(19252),
        p = a(73460),
        m = a(79650),
        x = a(36631),
        g = a(29013),
        A = a(90310),
        f = a(40360),
        j = a(68738),
        b = a(39652),
        y = a(8555),
        P = a(97334),
        w = a(22590),
        _ = a(59229),
        S = a(69805),
        C = a(30743),
        D = a(59799),
        R = a(16236),
        k = a(69600),
        I = a(70074),
        O = a(29070),
        F = a(83858),
        T = a(7805),
        E = a(97405),
        L = a(68903),
        N = a(67784),
        V = a(45376),
        z = a(96446),
        B = a(74600),
        M = a(13877),
        W = a(39243),
        $ = a(88700),
        Y = a(70579);
      function U(e) {
        let {
          searchValue: t,
          onSearch: a,
          dateValue: l,
          setDate: o,
          setSelectedPartner: n,
          setSelectedOtherProduct: r,
          type: i,
        } = e;
        const { partnersList: c, allOtherProducts: u } = (0, d.d4)((e) => ({
            loading: e.partner.loading,
            partnersList: e.partner.partner,
            allOtherProducts: e.otherProducts.allOtherProducts,
          })),
          { role: h } = (0, M.B)(),
          [v, p] = (0, s.useState)(''),
          [m, x] = (0, s.useState)(''),
          g = (0, d.wA)();
        (0, s.useEffect)(() => {
          if ('super_admin' === h || 'country_head' === i) {
            const e = { page: 1, search: v, dispatch: g, limit: 10 };
            g((0, W.g9)(e));
          }
        }, [g, v, h, i]);
        const A = [
            { label: 'All', value: '' },
            ...((null === c || void 0 === c ? void 0 : c.partners) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          f = (e) => {
            p(e.target.value);
          };
        (0, s.useEffect)(() => {
          const e = { page: 1, search: m, limit: 10, dispatch: g };
          g((0, $.my)(e));
        }, [g, m]);
        const j = [
            { label: 'All', value: '' },
            ...(u.otherProducts || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          b = (e) => {
            x(e.target.value);
          };
        return (0, Y.jsxs)(L.Ay, {
          container: !0,
          item: !0,
          spacing: 2,
          p: 2.5,
          children: [
            (0, Y.jsx)(L.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, Y.jsx)(N.A, {
                sx: { width: '100%' },
                size: 'small',
                className: 'small-select',
                label: 'Search',
                value: t,
                onChange: (e) => {
                  return (t = e.target.value), void a(t);
                  var t;
                },
              }),
            }),
            (0, Y.jsx)(L.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, Y.jsx)(V.A, {
                id: 'partnerType-select-demo',
                options: j,
                autoHighlight: !0,
                size: 'small',
                className: 'small-select',
                getOptionLabel: (e) => e.label,
                onChange: (e, t) => {
                  r(t || '');
                },
                renderOption: (e, t) =>
                  (0, Y.jsx)(z.A, {
                    component: 'li',
                    sx: { '& > img': { mr: 2, flexShrink: 0 } },
                    ...e,
                    children: t.label,
                  }),
                renderInput: (e) =>
                  (0, Y.jsx)(N.A, {
                    ...e,
                    label: 'Other Product',
                    onChange: b,
                    inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                  }),
              }),
            }),
            ('super_admin' === h || 'country_head' === i) &&
              (0, Y.jsx)(L.Ay, {
                item: !0,
                md: 3,
                sm: 6,
                children: (0, Y.jsx)(V.A, {
                  id: 'partnerType-select-demo',
                  options: A,
                  autoHighlight: !0,
                  size: 'small',
                  className: 'small-select',
                  getOptionLabel: (e) => e.label,
                  onChange: (e, t) => {
                    n(t || '');
                  },
                  renderOption: (e, t) =>
                    (0, Y.jsx)(z.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: t.label,
                    }),
                  renderInput: (e) =>
                    (0, Y.jsx)(N.A, {
                      ...e,
                      label: 'Partner',
                      onChange: f,
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
              }),
            (0, Y.jsx)(L.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, Y.jsxs)(B.A, {
                direction: 'row',
                spacing: 2,
                sx: { flexGrow: 1, justifyContent: 'flex-end', alignItems: 'center' },
                children: [
                  (0, Y.jsx)(N.A, {
                    name: 'from-date',
                    label: 'From Date',
                    size: 'small',
                    type: 'date',
                    variant: 'filled',
                    InputLabelProps: { shrink: !0 },
                    value: l.from,
                    onChange: (e) => {
                      return (t = 'from'), (a = e.target.value), void o(t, a);
                      var t, a;
                    },
                  }),
                  (0, Y.jsx)(N.A, {
                    name: 'to-date',
                    label: 'To Date',
                    size: 'small',
                    type: 'date',
                    variant: 'filled',
                    InputLabelProps: { shrink: !0 },
                    value: l.to,
                    onChange: (e) => {
                      return (t = 'to'), (a = e.target.value), void o(t, a);
                      var t, a;
                    },
                  }),
                ],
              }),
            }),
          ],
        });
      }
      function G() {
        var e;
        const t = (0, d.wA)(),
          a = (0, O.Mp)(),
          l = (0, T.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          L = (0, _.C)(),
          N = (0, i.u)(),
          { isDetailsReadAllowed: V } = (0, S.J)('REGISTRATION'),
          [z, B] = (0, s.useState)([]),
          [M, W] = (0, s.useState)(''),
          [$, G] = (0, s.useState)(''),
          [H, q] = (0, s.useState)({ from: '', to: '' }),
          [J, K] = (0, s.useState)(''),
          [X, Q] = (0, s.useState)(''),
          [Z, ee] = (0, s.useState)('');
        console.log('payment', Z);
        const {
            allRegistrations: te,
            loading: ae,
            downloadData: le,
            paymentCount: oe,
          } = (0, d.d4)((e) => {
            var t;
            return {
              loading: e.registrations.loading,
              allRegistrations: e.registrations.allRegistrations,
              downloadData: e.registrations.downloadRegistrations,
              paymentCount:
                null === (t = e.registrations.paymentCount) || void 0 === t ? void 0 : t.counts,
            };
          }),
          ne = null === te || void 0 === te ? void 0 : te.total,
          re = 'admin-registrations',
          ie = sessionStorage.getItem(`rowsPerPage_${re}`);
        (0, s.useEffect)(() => {
          const e = {
            page: l.page + 1,
            search: M || '',
            limit: ie || l.rowsPerPage,
            otherproductId: X.value,
            partner: J.value,
            dateFrom: H.from,
            dateTo: H.to,
            filterValue: Z,
            dispatch: t,
          };
          t((0, D.OO)(e));
        }, [t, l.page, X.value, l.rowsPerPage, H.from, H.to, ie, M, J, Z]),
          (0, s.useEffect)(() => {
            B(null === te || void 0 === te ? void 0 : te.registrations);
          }, [te]);
        const se = !(null !== z && void 0 !== z && z.length);
        (0, s.useEffect)(() => {
          const e = {
            search: M,
            otherproductId: X.value,
            partner: J.value,
            dateFrom: null === H || void 0 === H ? void 0 : H.from,
            dateTo: null === H || void 0 === H ? void 0 : H.to,
            filterValue: Z,
            dispatch: t,
          };
          t((0, D.np)(e));
        }, [
          null === H || void 0 === H ? void 0 : H.from,
          null === H || void 0 === H ? void 0 : H.to,
          t,
          M,
          J.value,
          X.value,
          Z,
        ]),
          (0, s.useEffect)(() => {
            const e = {
              search: M || '',
              otherproductId: X.value,
              dateFrom: H.from,
              dateTo: H.to,
              partner: J.value,
              dispatch: t,
            };
            t((0, D.Fj)(e));
          }, [H.from, H.to, t, M, X.value, J.value]);
        const de = (0, n.map)(null === le || void 0 === le ? void 0 : le.registrations, (e, t) => {
            var a, l, n, r;
            return {
              ...e,
              sl: t + 1,
              date: o()(null === e || void 0 === e ? void 0 : e.createdAt).format('DD-MM-YYYY'),
              name: null === e || void 0 === e ? void 0 : e.name,
              email: null === e || void 0 === e ? void 0 : e.email,
              contact: null === e || void 0 === e ? void 0 : e.phone,
              otherprouct:
                null === e || void 0 === e || null === (a = e.other_product) || void 0 === a
                  ? void 0
                  : a.title,
              partner:
                null === e || void 0 === e || null === (l = e.partner) || void 0 === l
                  ? void 0
                  : l.name,
              status: null !== e && void 0 !== e && e.is_paid ? 'Paid' : 'Unpaid',
              price:
                null === e || void 0 === e || null === (n = e.other_product) || void 0 === n
                  ? void 0
                  : n.price,
              offer:
                null === e || void 0 === e || null === (r = e.other_product) || void 0 === r
                  ? void 0
                  : r.offer_price,
              transaction_id: null === e || void 0 === e ? void 0 : e.payment_transaction_id,
            };
          }),
          ce = [
            {
              label: 'All',
              value: '',
              color: 'default',
              count: null === oe || void 0 === oe ? void 0 : oe.allRegistrations,
            },
            {
              label: 'Paid',
              value: 'PAID',
              color: 'success',
              count: null === oe || void 0 === oe ? void 0 : oe.paidRegistrations,
            },
            {
              label: 'Unpaid',
              value: 'UNPAID',
              color: 'error',
              count: null === oe || void 0 === oe ? void 0 : oe.unPaidRegistrations,
            },
          ];
        return (0, Y.jsxs)(Y.Fragment, {
          children: [
            (0, Y.jsx)(C.t, { title: 'Registrations' }),
            (0, Y.jsxs)(v.A, {
              maxWidth: !a.themeStretch && 'xl',
              children: [
                (0, Y.jsx)(F.A, {
                  heading: 'Registrations',
                  links: [
                    { name: 'Dashboard', href: w.f.dashboard.root },
                    { name: 'Registrations' },
                  ],
                  action: (0, Y.jsx)(Y.Fragment, {
                    children:
                      le &&
                      (null === le || void 0 === le ? void 0 : le.registrations) &&
                      (null === le ||
                      void 0 === le ||
                      null === (e = le.registrations) ||
                      void 0 === e
                        ? void 0
                        : e.length) > 0 &&
                      (0, Y.jsx)(h.A, {
                        sx: {
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                        },
                        children: (0, Y.jsxs)(r.CSVLink, {
                          data: de,
                          headers: [
                            { label: 'Date', key: 'date' },
                            { label: 'Name', key: 'name' },
                            { label: 'Contact', key: 'contact' },
                            { label: 'Email', key: 'email' },
                            { label: 'Other Product', key: 'otherprouct' },
                            { label: 'Partner', key: 'partner' },
                            { label: 'Status', key: 'status' },
                            { label: 'Price', key: 'price' },
                            { label: 'Offer Price', key: 'offer' },
                            { label: 'Transaction Id', key: 'transaction_id' },
                          ],
                          filename: 'Registration-List.csv',
                          style: {
                            textDecoration: 'none',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                          },
                          children: [
                            (0, Y.jsx)(x.A, { sx: { marginRight: '5px' } }),
                            ' Download (',
                            null === le || void 0 === le ? void 0 : le.total,
                            ')',
                          ],
                        }),
                      }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, Y.jsxs)(c.A, {
                  children: [
                    (0, Y.jsx)(g.A, {
                      value: Z,
                      onChange: (e, t) => {
                        ee(t), l.setPage(0);
                      },
                      sx: {
                        pt: 2,
                        px: 2.5,
                        boxShadow: `inset 0 -2px 0 0 ${(0, A.X4)(N.palette.grey[500], 0.08)}`,
                      },
                      children:
                        null === ce || void 0 === ce
                          ? void 0
                          : ce.map((e) =>
                              (0, Y.jsx)(
                                f.A,
                                {
                                  value: e.value,
                                  label: e.label,
                                  iconPosition: 'end',
                                  icon: (0, Y.jsx)(R.A, {
                                    variant: 'all' === e.value || e.value === Z ? 'filled' : 'soft',
                                    color: e.color,
                                    children: e.count,
                                  }),
                                },
                                e.value
                              )
                            ),
                    }),
                    (0, Y.jsx)(U, {
                      searchValue: M,
                      onSearch: W,
                      filters: $,
                      onCategory: G,
                      dateValue: H,
                      setDate: (e, t) => {
                        const a = { ...H, [e]: t };
                        q(a);
                      },
                      setSelectedPartner: K,
                      setSelectedOtherProduct: Q,
                    }),
                    (0, Y.jsx)(m.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: (0, Y.jsx)(k.A, {
                        children: (0, Y.jsxs)(u.A, {
                          size: l.dense ? 'small' : 'medium',
                          sx: { minWidth: 800 },
                          children: [
                            (0, Y.jsx)(T.er, {
                              order: l.order,
                              orderBy: l.orderBy,
                              headLabel: [
                                { id: 'date', label: 'Date' },
                                { id: 'name', label: 'Name' },
                                { id: 'contact', label: 'Contact' },
                                { id: 'otherprouct', label: 'Other Product' },
                                { id: 'partner', label: 'Partner' },
                                { id: 'status', label: 'Status' },
                                { id: 'price', label: 'Price' },
                                { id: 'action', label: 'Action' },
                              ],
                              numSelected: l.selected.length,
                              onSort: l.onSort,
                            }),
                            ae
                              ? (0, Y.jsx)(p.A, {
                                  children: (0, Y.jsx)(j.A, {
                                    children: (0, Y.jsx)(b.A, {
                                      align: 'center',
                                      colSpan: 12,
                                      sx: { py: 3 },
                                      children: (0, Y.jsx)(y.A, {
                                        sx: { textAlign: 'center' },
                                        children: (0, Y.jsx)(P.A, { color: 'warning' }),
                                      }),
                                    }),
                                  }),
                                })
                              : (0, Y.jsx)(p.A, {
                                  children:
                                    null === z || void 0 === z
                                      ? void 0
                                      : z.map((e) =>
                                          (0, Y.jsx)(
                                            E.A,
                                            {
                                              isDetailsReadAllowed: V,
                                              row: e,
                                              selected: l.selected.includes(e._id),
                                              onSelectRow: () => l.onSelectRow(e._id),
                                            },
                                            e._id
                                          )
                                        ),
                                }),
                            (0, Y.jsx)(T.Sm, { notFound: se }),
                          ],
                        }),
                      }),
                    }),
                    (0, Y.jsx)(T.We, {
                      count: ne || 0,
                      page: l.page,
                      rowsPerPage: l.rowsPerPage,
                      onPageChange: l.onChangePage,
                      onRowsPerPageChange: l.onChangeRowsPerPage,
                      dense: l.dense,
                      onChangeDense: l.onChangeDense,
                      identifier: re,
                    }),
                  ],
                }),
              ],
            }),
            (0, Y.jsx)(I.T, {
              open: L.value,
              onClose: L.onFalse,
              title: 'Delete',
              content: `Are you sure you want to delete ${l.selected.length} items?`,
              action: (0, Y.jsx)(h.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  L.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
    },
    97405: (e, t, a) => {
      a.d(t, { A: () => m });
      var l = a(44584),
        o = a(35475),
        n = a(68738),
        r = a(39652),
        i = a(94496),
        s = a(74600),
        d = a(77739),
        c = a(22590),
        u = a(13877),
        h = a(73705),
        v = a(16236),
        p = a(70579);
      function m(e) {
        var t;
        let { row: a, selected: m, type: x, tab: g, isDetailsReadAllowed: A } = e;
        const {
          name: f,
          email: j,
          phone: b,
          is_paid: y,
          _id: P,
          createdAt: w,
          partner: _,
          country_code: S,
          paid_at: C,
          is_payment_required: D,
          amount: R,
          offer_amount: k,
          title: I,
        } = a;
        console.log('isDetailsReadAllowed', A);
        const { role: O } = (0, u.B)(),
          F =
            null !== S && void 0 !== S && S.startsWith('+')
              ? null === S || void 0 === S
                ? void 0
                : S.slice(1)
              : `${S}`,
          T = S ? `+${F} ${b}` : b,
          E = w ? (0, l.A)(new Date(w), 'dd MMM yyyy') : '',
          L = D
            ? (0, p.jsxs)(s.A, {
                direction: 'row',
                alignItems: 'center',
                spacing: 1,
                children: [
                  k > 0 &&
                    (0, p.jsxs)(i.A, {
                      variant: 'caption',
                      sx: { textDecoration: 'line-through' },
                      children: ['\u20b9', k + R],
                    }),
                  (0, p.jsxs)(i.A, {
                    variant: 'caption',
                    sx: { fontWeight: 'bold' },
                    children: ['\u20b9', R],
                  }),
                ],
              })
            : (0, p.jsx)(i.A, { sx: { color: 'green', fontWeight: 'bold' }, children: 'Free' }),
          N = y ? 'Paid' : 'Unpaid';
        return (0, p.jsxs)(n.A, {
          hover: !0,
          selected: m,
          children: [
            (0, p.jsx)(r.A, {
              children: (0, p.jsxs)(s.A, {
                direction: 'column',
                spacing: 0.5,
                children: [
                  (0, p.jsx)(i.A, { variant: 'body2', children: E }),
                  (0, p.jsx)(i.A, {
                    variant: 'body2',
                    sx: { fontSize: '0.75rem', color: 'gray' },
                    children: w ? (0, l.A)(new Date(w), 'hh:mm a') : '',
                  }),
                ],
              }),
            }),
            (0, p.jsx)(r.A, { children: f }),
            (0, p.jsx)(r.A, {
              children: (0, p.jsxs)(s.A, {
                direction: 'column',
                spacing: 0.5,
                children: [(0, p.jsx)(i.A, { children: j }), (0, p.jsx)(i.A, { children: T })],
              }),
            }),
            (0, p.jsx)(r.A, {
              children:
                I ||
                (null === a || void 0 === a || null === (t = a.other_product) || void 0 === t
                  ? void 0
                  : t.title),
            }),
            ('super_admin' === O || 'country_head' === x || 'sub_head' === x || 'member' === O) &&
              ('subpartner' === g || !g) &&
              (0, p.jsx)(r.A, {
                children:
                  null !== _ && void 0 !== _ && _.name
                    ? null === _ || void 0 === _
                      ? void 0
                      : _.name
                    : '---',
              }),
            D
              ? (0, p.jsx)(r.A, {
                  children: (0, p.jsxs)(s.A, {
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'start',
                    gap: 0.5,
                    children: [
                      (0, p.jsx)(v.A, {
                        variant: 'soft',
                        color: 'Paid' === N ? 'success' : 'error',
                        sx: { borderRadius: '2px' },
                        children: N,
                      }),
                      (0, p.jsx)(i.A, { variant: 'caption', children: (0, h.ts)(C) }),
                    ],
                  }),
                })
              : (0, p.jsx)(r.A, {
                  children: (0, p.jsx)(v.A, {
                    variant: 'soft',
                    color: 'default',
                    sx: { borderRadius: '2px' },
                    children: 'N/A',
                  }),
                }),
            (0, p.jsx)(r.A, { children: L }),
            (0, p.jsx)(r.A, {
              align: 'left',
              children: (0, p.jsx)(s.A, {
                direction: 'row',
                alignItems: 'center',
                spacing: 1,
                children: (0, p.jsx)(d.A, {
                  title: A ? 'View' : 'You do not have permission',
                  children: (0, p.jsx)('span', {
                    children: (0, p.jsx)(o.N_, {
                      to:
                        'super_admin' === O || 'member' === O
                          ? c.f.dashboard.registration_view(P)
                          : c.f.dashboard.registration_view_partner(P),
                      style: { pointerEvents: A ? 'auto' : 'none' },
                      children: (0, p.jsx)(v.A, {
                        variant: 'soft',
                        sx: {
                          backgroundColor: '#EAF4FF',
                          color: A ? 'blue' : 'gray',
                          textTransform: 'none',
                          Px: 10,
                          cursor: 'pointer',
                        },
                        children: 'View',
                      }),
                    }),
                  }),
                }),
              }),
            }),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=8539.35e1acba.chunk.js.map
