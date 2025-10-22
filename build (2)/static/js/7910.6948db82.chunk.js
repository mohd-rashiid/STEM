'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [7910],
  {
    77910: (e, l, t) => {
      t.r(l), t.d(l, { default: () => te });
      var o = t(53536),
        i = t(62378),
        n = t(84575),
        a = t(65043),
        r = t(79456),
        s = t(12110),
        d = t(49633),
        c = t(19252),
        u = t(29013),
        v = t(90310),
        p = t(40360),
        x = t(36631),
        h = t(22590),
        m = t(59229),
        g = t(73705),
        j = t(30743),
        A = t(75618),
        b = t(7805),
        y = t(70074),
        f = t(29070),
        w = t(83858),
        S = t(26487),
        C = t(71806),
        P = t(74600),
        T = t(77739),
        D = t(73460),
        k = t(71716),
        _ = t(26240),
        R = t(79650),
        F = t(67132),
        z = t(13877),
        I = t(86386),
        E = t(16236),
        L = t(77804),
        W = t(69600),
        B = t(94857),
        O = t(73818),
        $ = t(77357),
        N = t(94814),
        V = t(67784),
        U = t(78632),
        H = t(17642),
        q = t(5174),
        K = t(45376),
        X = t(96446),
        M = t(39243),
        G = t(55),
        J = t(22227),
        Q = t(40846),
        Y = t(70579);
      function Z(e) {
        let {
          filters: l,
          onFilters: t,
          isSearchAvailable: o,
          dateFilter: i,
          type: n,
          setType: s,
          setSaleTypeLabel: d,
          setSelectedPartnerType: c,
          setSelectedPartner: u,
          setSelectedCountry: v,
          setPage: p,
          filterData: x,
        } = e;
        const h = (0, Q.f)(),
          m = (0, r.wA)(),
          { role: g } = (0, z.B)(),
          { data: j } = (0, z.gr)('partnerType'),
          {
            setPartner: A,
            setSaleTypeValue: b,
            setPartnerType: y,
            setDate: f,
            date: w,
            sortTab: S,
          } = x,
          {
            partnerType: C,
            partnersList: T,
            countryList: D,
          } = (0, r.d4)((e) => ({
            partnerType: e.partnerType.partnerType,
            partnersList: e.partner.partner,
            countryList: e.country.country,
          })),
          { state: k, setState: _ } = i,
          [R, F] = (0, a.useState)(''),
          I = [
            { label: 'All', value: '' },
            ...((null === C || void 0 === C ? void 0 : C.partnerTypes) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          E = (e) => {
            F(e.target.value);
          };
        (0, a.useEffect)(() => {
          if ('country_head' === j) {
            const e = { page: 1, search: R, limit: 10 };
            m((0, J.sN)(e));
          }
        }, [m, j, R]);
        const [W, B] = (0, a.useState)(''),
          O = [
            { label: 'All', value: '' },
            ...((null === T || void 0 === T ? void 0 : T.partners) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          [$, Z] = (0, a.useState)(''),
          ee = (e) => {
            Z(e.target.value);
          },
          le = [
            { label: 'All', value: '' },
            ...((null === D || void 0 === D ? void 0 : D.countries) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ];
        (0, a.useEffect)(() => {
          const e = { page: 1, search: $, dispatch: m, limit: 10 };
          m((0, G.oj)(e));
        }, [m, $]);
        (0, a.useEffect)(() => {
          if ('country_head' === j && 'subpartner' === S) {
            const e = { search: W, dispatch: m };
            m((0, M.g9)(e));
          }
        }, [j, m, W, S]);
        return (0, Y.jsxs)(Y.Fragment, {
          children: [
            (0, Y.jsxs)(P.A, {
              spacing: 2,
              alignItems: { xs: 'flex-end', md: 'center' },
              direction: { xs: 'column', md: 'row' },
              sx: { p: 2.5, pr: { xs: 2.5, md: 1 } },
              children: [
                (0, Y.jsxs)(P.A, {
                  flexDirection: 'row',
                  lg: 6,
                  children: [
                    (0, Y.jsx)(V.A, {
                      name: 'date',
                      label: 'From Date',
                      sx: { width: '100%', mr: 2 },
                      size: 'small',
                      type: 'date',
                      variant: 'filled',
                      InputLabelProps: { shrink: !0 },
                      inputProps: { min: '1000-01-01', max: '9999-12-31' },
                      onChange: (e) => {
                        return (
                          (l = e.target.value), _({ ...k, from: l }), void f({ ...w, from: l })
                        );
                        var l;
                      },
                    }),
                    (0, Y.jsx)(V.A, {
                      name: 'date',
                      label: 'To Date',
                      sx: { width: '100%' },
                      size: 'small',
                      type: 'date',
                      variant: 'filled',
                      InputLabelProps: { shrink: !0 },
                      inputProps: { min: '1000-01-01', max: '9999-12-31' },
                      onChange: (e) => {
                        return (l = e.target.value), _({ ...k, to: l }), void f({ ...w, to: l });
                        var l;
                      },
                    }),
                  ],
                }),
                (0, Y.jsx)(P.A, {
                  lg: 3,
                  sx: { width: 250 },
                  children: (0, Y.jsxs)(U.A, {
                    size: 'small',
                    className: 'small-select',
                    children: [
                      (0, Y.jsx)(H.A, { sx: { backgroundColor: 'white' }, children: 'Sale Type' }),
                      (0, Y.jsx)(q.A, {
                        value: n,
                        onChange: (e) => {
                          s(e.target.value), b(e.target.value);
                        },
                        children: [
                          { label: 'All', value: '' },
                          { label: 'School', value: 'school' },
                          { label: 'Course', value: 'course' },
                          { label: 'Product', value: 'product' },
                          { label: 'Other', value: 'other' },
                        ].map((e) =>
                          (0, Y.jsx)(
                            N.A,
                            {
                              title: null === e || void 0 === e ? void 0 : e.label,
                              value: e.value,
                              children: e.label,
                            },
                            e.value
                          )
                        ),
                      }),
                    ],
                  }),
                }),
                'country_head' === j &&
                  'subpartner' === S &&
                  (0, Y.jsx)(P.A, {
                    lg: 3,
                    sx: { mr: 2 },
                    children: (0, Y.jsx)(K.A, {
                      id: 'partner-select-demo',
                      sx: { width: 200 },
                      options: O,
                      autoHighlight: !0,
                      size: 'small',
                      className: 'small-select',
                      getOptionLabel: (e) => e.label,
                      onChange: (e, l) => {
                        u(l || ''), A((null === l || void 0 === l ? void 0 : l.value) || '');
                      },
                      renderOption: (e, l) =>
                        (0, Y.jsx)(X.A, {
                          component: 'li',
                          sx: { '& > img': { mr: 2, flexShrink: 0 } },
                          ...e,
                          children: null === l || void 0 === l ? void 0 : l.label,
                        }),
                      renderInput: (e) =>
                        (0, Y.jsx)(V.A, {
                          ...e,
                          label: 'Partner',
                          onChange: (e) => {
                            return (l = e.target.value), void B(l);
                            var l;
                          },
                          inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                        }),
                    }),
                  }),
                'country_head' === j &&
                  'subpartner' === S &&
                  (0, Y.jsx)(P.A, {
                    lg: 3,
                    children: (0, Y.jsx)(K.A, {
                      id: 'partnerType-select-demo',
                      sx: { width: 200 },
                      options: I,
                      autoHighlight: !0,
                      size: 'small',
                      className: 'small-select',
                      getOptionLabel: (e) => e.label,
                      onChange: (e, l) => {
                        c(l || ''), y((null === l || void 0 === l ? void 0 : l.value) || '');
                      },
                      renderOption: (e, l) =>
                        (0, Y.jsx)(X.A, {
                          component: 'li',
                          sx: { '& > img': { mr: 2, flexShrink: 0 } },
                          ...e,
                          children: l.label,
                        }),
                      renderInput: (e) =>
                        (0, Y.jsx)(V.A, {
                          ...e,
                          label: 'Partner Type',
                          onChange: E,
                          inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                        }),
                    }),
                  }),
                'super_admin' === g &&
                  (0, Y.jsx)(P.A, {
                    children: (0, Y.jsx)(K.A, {
                      id: 'country-select-demo',
                      sx: { width: 200 },
                      className: 'small-select',
                      options: le,
                      autoHighlight: !0,
                      getOptionLabel: (e) => e.label,
                      onChange: (e, l) => {
                        v(l || '');
                      },
                      renderOption: (e, l) =>
                        (0, Y.jsx)(X.A, {
                          component: 'li',
                          sx: { '& > img': { mr: 2, flexShrink: 0 } },
                          ...e,
                          children: l.label,
                        }),
                      renderInput: (e) =>
                        (0, Y.jsx)(V.A, {
                          ...e,
                          label: 'Country',
                          onChange: ee,
                          inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                        }),
                    }),
                  }),
              ],
            }),
            (0, Y.jsxs)(Q.A, {
              open: h.open,
              onClose: h.onClose,
              arrow: 'right-top',
              sx: { width: 140 },
              children: [
                (0, Y.jsxs)(N.A, {
                  onClick: () => {
                    h.onClose();
                  },
                  children: [(0, Y.jsx)(L.A, { icon: 'solar:printer-minimalistic-bold' }), 'Print'],
                }),
                (0, Y.jsxs)(N.A, {
                  onClick: () => {
                    h.onClose();
                  },
                  children: [(0, Y.jsx)(L.A, { icon: 'solar:import-bold' }), 'Import'],
                }),
                (0, Y.jsxs)(N.A, {
                  onClick: () => {
                    h.onClose();
                  },
                  children: [(0, Y.jsx)(L.A, { icon: 'solar:export-bold' }), 'Export'],
                }),
              ],
            }),
          ],
        });
      }
      function ee(e) {
        var l, t, o, i, n, c, x, j, A, f;
        let { filterData: w } = e;
        const { enqueueSnackbar: N } = (0, B.dh)(),
          V = (0, r.wA)(),
          U = (0, _.A)(),
          H = (0, F.rd)(),
          q = (0, b.K2)({ defaultOrderBy: 'createdAt' }),
          K = (0, m.C)(),
          { data: X } = (0, z.gr)('partnerType'),
          { loading: M, saleList: G } = (0, r.d4)((e) => ({
            loading: e.sale.loading,
            saleList: e.sale.sale,
          })),
          [J, Q] = (0, a.useState)(''),
          [ee, le] = (0, a.useState)(''),
          [te, oe] = (0, a.useState)(''),
          [ie, ne] = (0, a.useState)(''),
          [ae, re] = (0, a.useState)({ from: '', to: '' }),
          [se, de] = (0, a.useState)(''),
          [ce, ue] = (0, a.useState)(!1),
          [ve, pe] = (0, a.useState)({}),
          [xe, he] = (0, a.useState)([]),
          me = null === G || void 0 === G ? void 0 : G.total,
          ge = 'sale',
          je = [
            { id: '', label: 'No.' },
            { id: 'createDate', label: 'Date' },
            { id: 'sale_item', label: 'Sale Item' },
            { id: 'amount', label: 'Amount(Excl.Tax) ' },
            { id: 'tax', label: 'Tax ' },
            { id: 'total_price', label: 'Total Price ' },
          ],
          Ae = (e) => {
            e && pe(e), ue(!0);
          };
        console.log(ae);
        const be = sessionStorage.getItem(`rowsPerPage_${ge}`);
        (0, a.useEffect)(() => {
          const e = {
            page: q.page + 1,
            limit: be || q.rowsPerPage,
            partner: null === te || void 0 === te ? void 0 : te.value,
            status: se,
            type: J,
            dispatch: V,
            partnerType: null === ee || void 0 === ee ? void 0 : ee.value,
            date: ae,
          };
          'country_head' === X && null !== te && void 0 !== te && te.value
            ? V((0, I.q0)(e))
            : V((0, I.rd)(e));
        }, [
          V,
          J,
          ie,
          se,
          ae,
          q.page,
          q.rowsPerPage,
          ee,
          X,
          null === te || void 0 === te ? void 0 : te.value,
          be,
        ]),
          (0, a.useEffect)(() => {
            he(null === G || void 0 === G ? void 0 : G.sales);
          }, [G]);
        const ye = (0, g.dS)(
            null === ae || void 0 === ae ? void 0 : ae.from,
            null === ae || void 0 === ae ? void 0 : ae.to
          ),
          fe = [],
          we =
            (null !== xe && void 0 !== xe && xe.length,
            !(null !== xe && void 0 !== xe && xe.length)),
          Se = [
            {
              value: '',
              label: 'All',
              color: 'default',
              count:
                null !==
                  (l =
                    null === G || void 0 === G || null === (t = G.count) || void 0 === t
                      ? void 0
                      : t.allCount) && void 0 !== l
                  ? l
                  : 0,
            },
            {
              value: 'processing',
              label: 'Processing',
              color: 'info',
              count:
                null !==
                  (o =
                    null === G || void 0 === G || null === (i = G.count) || void 0 === i
                      ? void 0
                      : i.processing) && void 0 !== o
                  ? o
                  : 0,
            },
            {
              value: 'approved',
              label: 'Approved',
              color: 'success',
              count:
                null !==
                  (n =
                    null === G || void 0 === G || null === (c = G.count) || void 0 === c
                      ? void 0
                      : c.approved) && void 0 !== n
                  ? n
                  : 0,
            },
            {
              value: 'rejected',
              label: 'Rejected',
              color: 'error',
              count:
                null !==
                  (x =
                    null === G || void 0 === G || null === (j = G.count) || void 0 === j
                      ? void 0
                      : j.rejected) && void 0 !== x
                  ? x
                  : 0,
            },
          ],
          Ce = (0, a.useCallback)(
            (e) => {
              const l = null === xe || void 0 === xe ? void 0 : xe.filter((l) => l.id !== e);
              N('Delete success!'),
                he(l),
                q.onUpdatePageDeleteRow(null === fe || void 0 === fe ? void 0 : fe.length);
            },
            [null === fe || void 0 === fe ? void 0 : fe.length, N, q, xe]
          ),
          Pe = (0, a.useCallback)(
            (e) => {
              H.push(h.f.dashboard.invoice.edit(e));
            },
            [H]
          ),
          Te = (0, a.useCallback)(
            (e) => {
              H.push(h.f.dashboard.invoice.details(e));
            },
            [H]
          );
        return (0, Y.jsxs)(Y.Fragment, {
          children: [
            ce && (0, Y.jsx)($.A, { saleData: ve, setSaleId: pe, setOpen: ue, open: ce }),
            (0, Y.jsxs)(s.A, {
              children: [
                (0, Y.jsxs)(P.A, {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  children: [
                    (0, Y.jsx)(u.A, {
                      value: se,
                      onChange: (e, l) => {
                        de(l), null === w || void 0 === w || w.setSortValue(l);
                      },
                      sx: {
                        px: 2.5,
                        boxShadow: `inset 0 -2px 0 0 ${(0, v.X4)(U.palette.grey[500], 0.08)}`,
                      },
                      children:
                        null === Se || void 0 === Se
                          ? void 0
                          : Se.map((e) =>
                              (0, Y.jsx)(
                                p.A,
                                {
                                  value: e.value,
                                  label: e.label,
                                  iconPosition: 'end',
                                  icon: (0, Y.jsx)(E.A, {
                                    variant:
                                      'all' === e.value || e.value === se ? 'filled' : 'soft',
                                    color: e.color,
                                    children: e.count,
                                  }),
                                },
                                e.value
                              )
                            ),
                    }),
                    (0, Y.jsx)(S.A, {
                      color: 'success',
                      variant: 'filled',
                      size: 'small',
                      sx: { mr: 2, textTransform: 'capitalize', backgroundColor: '#00A76F' },
                      label: `Total Amount of ${se} sales : \u20b9 ${(null === G || void 0 === G ? void 0 : G.totalSalesAmount) || 0} `,
                    }),
                  ],
                }),
                (0, Y.jsx)(Z, {
                  filters: se,
                  isSearchAvailable: !0,
                  type: J,
                  setType: Q,
                  onFilters: (e, l) => ne(l),
                  dateError: ye,
                  dateFilter: { state: ae, setState: re },
                  setSelectedPartnerType: le,
                  setSelectedPartner: oe,
                  filterData: w,
                }),
                (0, Y.jsxs)(R.A, {
                  sx: { position: 'relative', overflow: 'unset' },
                  children: [
                    (0, Y.jsx)(b.Uv, {
                      dense: q.dense,
                      numSelected: null === (A = q.selected) || void 0 === A ? void 0 : A.length,
                      rowCount: null === xe || void 0 === xe ? void 0 : xe.length,
                      onSelectAllRows: (e) => {
                        q.onSelectAllRows(
                          e,
                          xe.map((e) => e.id)
                        );
                      },
                      action: (0, Y.jsxs)(P.A, {
                        direction: 'row',
                        children: [
                          (0, Y.jsx)(T.A, {
                            title: 'Sent',
                            children: (0, Y.jsx)(k.A, {
                              color: 'primary',
                              children: (0, Y.jsx)(L.A, { icon: 'iconamoon:send-fill' }),
                            }),
                          }),
                          (0, Y.jsx)(T.A, {
                            title: 'Download',
                            children: (0, Y.jsx)(k.A, {
                              color: 'primary',
                              children: (0, Y.jsx)(L.A, { icon: 'eva:download-outline' }),
                            }),
                          }),
                          (0, Y.jsx)(T.A, {
                            title: 'Print',
                            children: (0, Y.jsx)(k.A, {
                              color: 'primary',
                              children: (0, Y.jsx)(L.A, {
                                icon: 'solar:printer-minimalistic-bold',
                              }),
                            }),
                          }),
                          (0, Y.jsx)(T.A, {
                            title: 'Delete',
                            children: (0, Y.jsx)(k.A, {
                              color: 'primary',
                              onClick: K.onTrue,
                              children: (0, Y.jsx)(L.A, { icon: 'solar:trash-bin-trash-bold' }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    (0, Y.jsx)(W.A, {
                      children: (0, Y.jsxs)(C.A, {
                        size: q.dense ? 'small' : 'medium',
                        sx: { minWidth: 800 },
                        children: [
                          (0, Y.jsx)(b.er, {
                            order: q.order,
                            orderBy: q.orderBy,
                            headLabel:
                              'country_head' === X
                                ? [
                                    { id: '', label: 'No.' },
                                    { id: 'createDate', label: 'Date' },
                                    { id: 'sale_item', label: 'Sale Item' },
                                    { id: 'amount', label: 'Amount(Excl.Tax)' },
                                    { id: 'tax', label: 'Tax' },
                                    { id: 'total_price', label: 'Total Price ' },
                                    { id: '' },
                                  ]
                                : je,
                            rowCount: null === xe || void 0 === xe ? void 0 : xe.length,
                            numSelected:
                              null === (f = q.selected) || void 0 === f ? void 0 : f.length,
                            onSort: q.onSort,
                          }),
                          (0, Y.jsx)(D.A, {
                            sx: { minHeight: '500px' },
                            children: (xe || []).map((e, l) => {
                              var t;
                              return (0, Y.jsx)(
                                O.A,
                                {
                                  index: l,
                                  page: q.page + 1,
                                  rowsPerPage: be || q.rowsPerPage || 5,
                                  handleEditClick: Ae,
                                  row: e,
                                  selected:
                                    null === q ||
                                    void 0 === q ||
                                    null === (t = q.selected) ||
                                    void 0 === t
                                      ? void 0
                                      : t.includes(e.id),
                                  onSelectRow: () => q.onSelectRow(e.id),
                                  onViewRow: () => Te(e.id),
                                  onEditRow: () => Pe(e.id),
                                  onDeleteRow: () => Ce(e.id),
                                  loading: M,
                                  colSpan: null === je || void 0 === je ? void 0 : je.length,
                                  minimal: !0,
                                  tab: null === w || void 0 === w ? void 0 : w.sortTab,
                                },
                                e.id
                              );
                            }),
                          }),
                          (0, Y.jsx)(b.Sm, { title: 'Sales', notFound: we }),
                        ],
                      }),
                    }),
                  ],
                }),
                (0, Y.jsx)(b.We, {
                  count: me || 0,
                  page: q.page,
                  rowsPerPage: q.rowsPerPage,
                  onPageChange: q.onChangePage,
                  onRowsPerPageChange: q.onChangeRowsPerPage,
                  dense: q.dense,
                  onChangeDense: q.onChangeDense,
                  identifier: ge,
                }),
              ],
            }),
            (0, Y.jsx)(y.T, {
              open: K.value,
              onClose: K.onFalse,
              title: 'Delete',
              content: (0, Y.jsxs)(Y.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, Y.jsxs)('strong', { children: [' ', q.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, Y.jsx)(d.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  K.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      function le(e) {
        var l, t, o, i, n, c, x, j, A, f;
        let { minimal: w, filterData: N } = e;
        const { enqueueSnackbar: V } = (0, B.dh)(),
          U = (0, r.wA)(),
          H = (0, _.A)(),
          q = (0, F.rd)(),
          K = (0, b.K2)({ defaultOrderBy: 'createdAt' }),
          X = (0, m.C)(),
          { data: M } = (0, z.gr)('partnerType'),
          { loading: G, saleList: J } = (0, r.d4)((e) => ({
            loading: e.sale.loading,
            saleList: e.sale.subPartnerSale,
          })),
          [Q, ee] = (0, a.useState)(''),
          [le, te] = (0, a.useState)(''),
          [oe, ie] = (0, a.useState)(''),
          [ne, ae] = (0, a.useState)(''),
          [re, se] = (0, a.useState)({ from: '', to: '' }),
          [de, ce] = (0, a.useState)(''),
          [ue, ve] = (0, a.useState)(!1),
          [pe, xe] = (0, a.useState)({}),
          [he, me] = (0, a.useState)([]),
          ge = null === J || void 0 === J ? void 0 : J.total,
          je = 'sale',
          Ae = sessionStorage.getItem(`rowsPerPage_${je}`),
          be = [
            { id: '', label: 'No.' },
            { id: 'createDate', label: 'Date' },
            { id: 'sale_item', label: 'Sale Item' },
            { id: 'amount', label: 'Amount(Excl.Tax) ' },
            { id: 'tax', label: 'Tax ' },
            { id: 'total_price', label: 'Total Price ' },
          ],
          ye = (e) => {
            e && xe(e), ve(!0);
          };
        (0, a.useEffect)(() => {
          const e = {
            page: K.page + 1,
            limit: Ae || K.rowsPerPage,
            partner: null === oe || void 0 === oe ? void 0 : oe.value,
            status: de,
            type: Q,
            dispatch: U,
            partnerType: null === le || void 0 === le ? void 0 : le.value,
            date: re,
          };
          U((0, I.o1)(e));
        }, [
          U,
          Q,
          ne,
          de,
          re,
          K.page,
          K.rowsPerPage,
          le,
          M,
          null === oe || void 0 === oe ? void 0 : oe.value,
          Ae,
        ]),
          (0, a.useEffect)(() => {
            me(null === J || void 0 === J ? void 0 : J.sales);
          }, [J]);
        const fe = (0, g.dS)(
            null === re || void 0 === re ? void 0 : re.from,
            null === re || void 0 === re ? void 0 : re.to
          ),
          we = [],
          Se =
            (null !== he && void 0 !== he && he.length,
            !(null !== he && void 0 !== he && he.length)),
          Ce = [
            {
              value: '',
              label: 'All',
              color: 'default',
              count:
                null !==
                  (l =
                    null === J || void 0 === J || null === (t = J.count) || void 0 === t
                      ? void 0
                      : t.allCount) && void 0 !== l
                  ? l
                  : 0,
            },
            {
              value: 'processing',
              label: 'Processing',
              color: 'info',
              count:
                null !==
                  (o =
                    null === J || void 0 === J || null === (i = J.count) || void 0 === i
                      ? void 0
                      : i.processing) && void 0 !== o
                  ? o
                  : 0,
            },
            {
              value: 'approved',
              label: 'Approved',
              color: 'success',
              count:
                null !==
                  (n =
                    null === J || void 0 === J || null === (c = J.count) || void 0 === c
                      ? void 0
                      : c.approved) && void 0 !== n
                  ? n
                  : 0,
            },
            {
              value: 'rejected',
              label: 'Rejected',
              color: 'error',
              count:
                null !==
                  (x =
                    null === J || void 0 === J || null === (j = J.count) || void 0 === j
                      ? void 0
                      : j.rejected) && void 0 !== x
                  ? x
                  : 0,
            },
          ],
          Pe = (0, a.useCallback)(
            (e) => {
              const l = null === he || void 0 === he ? void 0 : he.filter((l) => l.id !== e);
              V('Delete success!'),
                me(l),
                K.onUpdatePageDeleteRow(null === we || void 0 === we ? void 0 : we.length);
            },
            [null === we || void 0 === we ? void 0 : we.length, V, K, he]
          ),
          Te = (0, a.useCallback)(
            (e) => {
              q.push(h.f.dashboard.invoice.edit(e));
            },
            [q]
          ),
          De = (0, a.useCallback)(
            (e) => {
              q.push(h.f.dashboard.invoice.details(e));
            },
            [q]
          );
        return (0, Y.jsxs)(Y.Fragment, {
          children: [
            ue && (0, Y.jsx)($.A, { saleData: pe, setSaleId: xe, setOpen: ve, open: ue }),
            (0, Y.jsxs)(s.A, {
              children: [
                (0, Y.jsxs)(P.A, {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  children: [
                    (0, Y.jsx)(u.A, {
                      value: de,
                      onChange: (e, l) => {
                        ce(l), null === N || void 0 === N || N.setSortValue(l);
                      },
                      sx: {
                        px: 2.5,
                        boxShadow: `inset 0 -2px 0 0 ${(0, v.X4)(H.palette.grey[500], 0.08)}`,
                      },
                      children:
                        null === Ce || void 0 === Ce
                          ? void 0
                          : Ce.map((e) =>
                              (0, Y.jsx)(
                                p.A,
                                {
                                  value: e.value,
                                  label: e.label,
                                  iconPosition: 'end',
                                  icon: (0, Y.jsx)(E.A, {
                                    variant:
                                      'all' === e.value || e.value === de ? 'filled' : 'soft',
                                    color: e.color,
                                    children: e.count,
                                  }),
                                },
                                e.value
                              )
                            ),
                    }),
                    (0, Y.jsx)(S.A, {
                      color: 'success',
                      variant: 'filled',
                      size: 'small',
                      sx: { mr: 2, textTransform: 'capitalize', backgroundColor: '#00A76F' },
                      label: `Total Amount of ${de} sales : \u20b9 ${(null === J || void 0 === J ? void 0 : J.totalSalesAmount) || 0} `,
                    }),
                  ],
                }),
                (0, Y.jsx)(Z, {
                  filters: de,
                  isSearchAvailable: !0,
                  type: Q,
                  setType: ee,
                  onFilters: (e, l) => ae(l),
                  dateError: fe,
                  dateFilter: { state: re, setState: se },
                  setSelectedPartnerType: te,
                  setSelectedPartner: ie,
                  filterData: N,
                  setPage: () => {
                    K.setPage(0);
                  },
                }),
                (0, Y.jsxs)(R.A, {
                  sx: { position: 'relative', overflow: 'unset' },
                  children: [
                    (0, Y.jsx)(b.Uv, {
                      dense: K.dense,
                      numSelected: null === (A = K.selected) || void 0 === A ? void 0 : A.length,
                      rowCount: null === he || void 0 === he ? void 0 : he.length,
                      onSelectAllRows: (e) => {
                        K.onSelectAllRows(
                          e,
                          he.map((e) => e.id)
                        );
                      },
                      action: (0, Y.jsxs)(P.A, {
                        direction: 'row',
                        children: [
                          (0, Y.jsx)(T.A, {
                            title: 'Sent',
                            children: (0, Y.jsx)(k.A, {
                              color: 'primary',
                              children: (0, Y.jsx)(L.A, { icon: 'iconamoon:send-fill' }),
                            }),
                          }),
                          (0, Y.jsx)(T.A, {
                            title: 'Download',
                            children: (0, Y.jsx)(k.A, {
                              color: 'primary',
                              children: (0, Y.jsx)(L.A, { icon: 'eva:download-outline' }),
                            }),
                          }),
                          (0, Y.jsx)(T.A, {
                            title: 'Print',
                            children: (0, Y.jsx)(k.A, {
                              color: 'primary',
                              children: (0, Y.jsx)(L.A, {
                                icon: 'solar:printer-minimalistic-bold',
                              }),
                            }),
                          }),
                          (0, Y.jsx)(T.A, {
                            title: 'Delete',
                            children: (0, Y.jsx)(k.A, {
                              color: 'primary',
                              onClick: X.onTrue,
                              children: (0, Y.jsx)(L.A, { icon: 'solar:trash-bin-trash-bold' }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    (0, Y.jsx)(W.A, {
                      children: (0, Y.jsxs)(C.A, {
                        size: K.dense ? 'small' : 'medium',
                        sx: { minWidth: 800 },
                        children: [
                          (0, Y.jsx)(b.er, {
                            order: K.order,
                            orderBy: K.orderBy,
                            headLabel:
                              'country_head' === M
                                ? [
                                    { id: '', label: 'No.' },
                                    { id: 'createDate', label: 'Date' },
                                    { id: 'partner', label: 'Partner' },
                                    { id: 'sale_item', label: 'Sale Item' },
                                    { id: 'amount', label: 'Amount(Excl.Tax) ' },
                                    { id: 'tax', label: 'Tax' },
                                    { id: 'total_price', label: 'Total Price ' },
                                    { id: '' },
                                  ]
                                : be,
                            rowCount: null === he || void 0 === he ? void 0 : he.length,
                            numSelected:
                              null === (f = K.selected) || void 0 === f ? void 0 : f.length,
                            onSort: K.onSort,
                          }),
                          (0, Y.jsx)(D.A, {
                            sx: { minHeight: '500px' },
                            children: (he || []).map((e, l) => {
                              var t;
                              return (0, Y.jsx)(
                                O.A,
                                {
                                  index: l,
                                  page: K.page + 1,
                                  rowsPerPage: Ae || K.rowsPerPage || 5,
                                  handleEditClick: ye,
                                  row: e,
                                  selected:
                                    null === K ||
                                    void 0 === K ||
                                    null === (t = K.selected) ||
                                    void 0 === t
                                      ? void 0
                                      : t.includes(e.id),
                                  onSelectRow: () => K.onSelectRow(e.id),
                                  onViewRow: () => De(e.id),
                                  onEditRow: () => Te(e.id),
                                  onDeleteRow: () => Pe(e.id),
                                  loading: G,
                                  colSpan: null === be || void 0 === be ? void 0 : be.length,
                                  minimal: w,
                                  tab: null === N || void 0 === N ? void 0 : N.sortTab,
                                },
                                e.id
                              );
                            }),
                          }),
                          (0, Y.jsx)(b.Sm, { title: 'Sales', notFound: Se }),
                        ],
                      }),
                    }),
                  ],
                }),
                (0, Y.jsx)(b.We, {
                  count: ge || 0,
                  page: K.page,
                  rowsPerPage: K.rowsPerPage,
                  onPageChange: K.onChangePage,
                  onRowsPerPageChange: K.onChangeRowsPerPage,
                  dense: K.dense,
                  onChangeDense: K.onChangeDense,
                  identifier: je,
                }),
              ],
            }),
            (0, Y.jsx)(y.T, {
              open: X.value,
              onClose: X.onFalse,
              title: 'Delete',
              content: (0, Y.jsxs)(Y.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, Y.jsxs)('strong', { children: [' ', K.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, Y.jsx)(d.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  X.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      function te() {
        var e;
        const l = (0, f.Mp)(),
          t = (0, n.u)(),
          S = (0, b.K2)({ defaultOrderBy: 'createdAt' }),
          C = (0, m.C)(),
          P = (0, r.wA)(),
          { partnerProfile: T, excelData: D } = (0, r.d4)((e) => {
            var l;
            return {
              partnerProfile:
                null === (l = e.partner.profile) || void 0 === l ? void 0 : l.findPartner,
              excelData: e.excel.ExcelData,
            };
          }),
          [k, _] = (0, a.useState)('direct'),
          [R, F] = (0, a.useState)(''),
          [z, I] = (0, a.useState)(null),
          [E, L] = (0, a.useState)(''),
          [W, B] = (0, a.useState)(''),
          [O, $] = (0, a.useState)(''),
          [N, V] = (0, a.useState)({ from: '', to: '' }),
          U = [];
        'affiliate' !== (null === T || void 0 === T ? void 0 : T.type) &&
          U.push(
            { value: 'direct', label: 'Direct' },
            { value: 'subpartner', label: 'Subpartner' }
          ),
          (0, a.useEffect)(() => {
            if ('affiliate' !== (null === T || void 0 === T ? void 0 : T.type)) {
              const e = {
                module_type: 'sale',
                listType: 'direct' === k ? 'DIRECT' : 'SUB_PARTNER',
                date: N,
                search: R,
                partner: z,
                partner_type: O,
                status: E,
                type: W,
                dispatch: P,
              };
              P((0, A.wx)(e));
            }
          }, [P, null === T || void 0 === T ? void 0 : T.type, W, z, O, E, N, R, k]);
        const H = (e) => {
            var l, t, o;
            switch (null === e || void 0 === e ? void 0 : e.type) {
              case 'other':
                return {
                  title:
                    null === e || void 0 === e || null === (l = e.other_product) || void 0 === l
                      ? void 0
                      : l.title,
                  subtitle: 'Other Product',
                };
              case 'course':
                return {
                  title:
                    null === e || void 0 === e || null === (t = e.course) || void 0 === t
                      ? void 0
                      : t.title,
                  subtitle: 'Course',
                };
              case 'school':
                return {
                  title:
                    null === e || void 0 === e || null === (o = e.school) || void 0 === o
                      ? void 0
                      : o.name,
                  subtitle: 'School',
                };
              default:
                return '';
            }
          },
          q = (0, o.map)(null === D || void 0 === D ? void 0 : D.sales, (e, l) => {
            var t, o, i, n, a, r;
            return {
              sl: l,
              date: (0, g.ts)(null === e || void 0 === e ? void 0 : e.createdAt),
              item:
                null !== (t = null === (o = H(e)) || void 0 === o ? void 0 : o.title) &&
                void 0 !== t
                  ? t
                  : '',
              type:
                null !== (i = null === e || void 0 === e ? void 0 : e.type) && void 0 !== i
                  ? i
                  : 'Other',
              amount:
                null !== (n = null === e || void 0 === e ? void 0 : e.amount) && void 0 !== n
                  ? n
                  : 0,
              partner:
                null !==
                  (a =
                    null === e || void 0 === e || null === (r = e.partner) || void 0 === r
                      ? void 0
                      : r.name) && void 0 !== a
                  ? a
                  : '',
              status: null === e || void 0 === e ? void 0 : e.status,
            };
          }),
          K = {
            setSearch: F,
            setPartner: I,
            setSortValue: L,
            setSaleTypeValue: B,
            setPartnerType: $,
            setDate: V,
            date: N,
            sortTab: k,
          };
        return (0, Y.jsxs)(Y.Fragment, {
          children: [
            (0, Y.jsx)(j.t, { title: 'Sale' }),
            (0, Y.jsxs)(c.A, {
              maxWidth: !l.themeStretch && 'xl',
              children: [
                (0, Y.jsx)(w.A, {
                  heading: 'Sales',
                  links: [{ name: 'Dashboard', href: h.f.dashboard.root }, { name: 'Sales' }],
                  action: (0, Y.jsx)(Y.Fragment, {
                    children:
                      D &&
                      (null === D || void 0 === D ? void 0 : D.sales) &&
                      (null === D || void 0 === D || null === (e = D.sales) || void 0 === e
                        ? void 0
                        : e.length) > 0 &&
                      (0, Y.jsx)(d.A, {
                        sx: {
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                        },
                        children: (0, Y.jsxs)(i.CSVLink, {
                          data: q,
                          headers: [
                            { label: 'sl', key: 'sl' },
                            { label: 'Date', key: 'date' },
                            { label: 'Item', key: 'item' },
                            { label: 'Type', key: 'type' },
                            { label: 'Amount', key: 'amount' },
                            { label: 'Partner', key: 'partner' },
                            { label: 'Status', key: 'status' },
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
                            null === D || void 0 === D ? void 0 : D.total,
                            ')',
                          ],
                        }),
                      }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, Y.jsxs)(s.A, {
                  children: [
                    'affiliate' !== (null === T || void 0 === T ? void 0 : T.type) &&
                      (0, Y.jsx)(u.A, {
                        value: k,
                        onChange: (e, l) => _(l),
                        sx: {
                          px: 2.5,
                          mb: 2,
                          boxShadow: `inset 0 -2px 0 0 ${(0, v.X4)(t.palette.grey[500], 0.08)}`,
                        },
                        children:
                          null === U || void 0 === U
                            ? void 0
                            : U.map((e) =>
                                (0, Y.jsx)(
                                  p.A,
                                  { value: e.value, label: e.label, iconPosition: 'end' },
                                  e.value
                                )
                              ),
                      }),
                    'direct' === k
                      ? (0, Y.jsx)(ee, { minimal: !0, filterData: K })
                      : (0, Y.jsx)(le, { minimal: !0, filterData: K }),
                  ],
                }),
              ],
            }),
            (0, Y.jsx)(y.T, {
              open: C.value,
              onClose: C.onFalse,
              title: 'Delete',
              content: (0, Y.jsxs)(Y.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, Y.jsxs)('strong', { children: [' ', S.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, Y.jsx)(d.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  C.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
    },
    77357: (e, l, t) => {
      t.d(l, { A: () => A });
      var o = t(26240),
        i = t(71716),
        n = t(74802),
        a = t(26353),
        r = t(30344),
        s = t(74600),
        d = t(68903),
        c = t(94496),
        u = t(83462),
        v = t(4219),
        p = t(96446),
        x = t(35316),
        h = t(81145),
        m = t(16236),
        g = t(77105),
        j = t(70579);
      function A(e) {
        var l, t, A, b, y;
        let { open: f, setOpen: w, saleData: S, setSaleId: C } = e;
        const P = (0, o.A)(),
          T = (0, r.A)(P.breakpoints.down('md'));
        console.log(S);
        const D = () => {
            w(!1), C({});
          },
          k = () => {
            var e, l, t;
            switch (null === S || void 0 === S ? void 0 : S.type) {
              case 'other':
                return {
                  title:
                    null === S || void 0 === S || null === (e = S.other_product) || void 0 === e
                      ? void 0
                      : e.title,
                  subtitle: 'Other Product',
                };
              case 'course':
                return {
                  title:
                    null === S || void 0 === S || null === (l = S.course) || void 0 === l
                      ? void 0
                      : l.title,
                  subtitle: 'Course',
                };
              case 'school':
                return {
                  title:
                    null === S || void 0 === S || null === (t = S.school) || void 0 === t
                      ? void 0
                      : t.name,
                  subtitle: 'School',
                };
              default:
                return '';
            }
          },
          _ = (0, j.jsxs)(s.A, {
            spacing: 3,
            sx: {},
            children: [
              (0, j.jsxs)(s.A, {
                sx: {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px dotted #ccc',
                  paddingBottom: '1.5rem',
                },
                children: [
                  (0, j.jsxs)(s.A, {
                    sx: { display: 'flex', flexDirection: 'row' },
                    children: [
                      (0, j.jsx)(d.Ay, {
                        item: !0,
                        children:
                          null !== S &&
                          void 0 !== S &&
                          null !== (l = S.course) &&
                          void 0 !== l &&
                          l.images &&
                          (null === S || void 0 === S || null === (t = S.course) || void 0 === t
                            ? void 0
                            : t.images.length) > 0
                            ? (0, j.jsx)('img', {
                                style: { width: '48px', height: '48px', borderRadius: '12px' },
                                src:
                                  null === S ||
                                  void 0 === S ||
                                  null === (A = S.course) ||
                                  void 0 === A
                                    ? void 0
                                    : A.images[0].url,
                                alt: 'course img',
                              })
                            : (0, j.jsx)('img', {
                                style: { width: '48px', height: '48px', borderRadius: '12px' },
                                src: h,
                                alt: 'default img',
                              }),
                      }),
                      (0, j.jsx)(d.Ay, {
                        item: !0,
                        sx: { display: 'flex', flexDirection: 'column', marginLeft: '1rem' },
                        children: (0, j.jsx)(a.A, {
                          primary: null === (b = k()) || void 0 === b ? void 0 : b.title,
                          secondary: null === (y = k()) || void 0 === y ? void 0 : y.subtitle,
                          primaryTypographyProps: { typography: 'body2', noWrap: !0 },
                          secondaryTypographyProps: {
                            mt: 0.5,
                            component: 'span',
                            typography: 'caption',
                          },
                        }),
                      }),
                    ],
                  }),
                  (0, j.jsx)(d.Ay, {
                    children: (0, j.jsxs)(c.A, {
                      variant: 'subtitle2',
                      children: [' \u20b9 ', null === S || void 0 === S ? void 0 : S.amount],
                    }),
                  }),
                ],
              }),
              (0, j.jsx)(s.A, {
                sx: { justifyContent: 'space-between' },
                children: (0, j.jsxs)(s.A, {
                  sx: { flexDirection: 'column', marginLeft: 'auto' },
                  children: [
                    (null === S || void 0 === S ? void 0 : S.discount) &&
                      (0, j.jsxs)(d.Ay, {
                        sx: {
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '8px',
                        },
                        children: [
                          (0, j.jsx)(d.Ay, {
                            sx: { minWidth: '100px', display: 'flex', justifyContent: 'flex-end' },
                            children: (0, j.jsx)(c.A, {
                              variant: 'body2',
                              sx: { color: '#919EAB' },
                              children: 'Discount',
                            }),
                          }),
                          (0, j.jsxs)(d.Ay, {
                            sx: { minWidth: '150px', display: 'flex', justifyContent: 'flex-end' },
                            children: [
                              ' ',
                              (0, j.jsxs)(c.A, {
                                variant: 'subtitle2',
                                sx: { color: '#22C55E' },
                                children: [
                                  '\u20b9 ',
                                  null === S || void 0 === S ? void 0 : S.discount,
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    (null === S || void 0 === S ? void 0 : S.amount) &&
                      (0, j.jsxs)(d.Ay, {
                        sx: {
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                        children: [
                          (0, j.jsx)(d.Ay, {
                            sx: { minWidth: '100px', display: 'flex', justifyContent: 'flex-end' },
                            children: (0, j.jsx)(c.A, { variant: 'subtitle2', children: 'Total' }),
                          }),
                          (0, j.jsx)(d.Ay, {
                            sx: { minWidth: '150px', display: 'flex', justifyContent: 'flex-end' },
                            children: (0, j.jsxs)(c.A, {
                              variant: 'subtitle2',
                              children: ['\u20b9 ', null === S || void 0 === S ? void 0 : S.amount],
                            }),
                          }),
                        ],
                      }),
                  ],
                }),
              }),
            ],
          });
        return (0, j.jsx)('div', {
          children: (0, j.jsxs)(u.A, {
            fullScreen: T,
            open: f,
            onClose: D,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, j.jsx)(v.A, {
                id: 'responsive-dialog-title',
                children: (0, j.jsxs)(s.A, {
                  sx: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                  },
                  children: [
                    (0, j.jsxs)(p.A, {
                      sx: {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexDirection: 'row',
                      },
                      children: [
                        (0, j.jsx)(c.A, { variant: 'subtitle2', children: 'Sale Items Details' }),
                        (null === S || void 0 === S ? void 0 : S.status) &&
                          (0, j.jsx)(m.A, {
                            variant: 'soft',
                            color:
                              ('approved' === (null === S || void 0 === S ? void 0 : S.status)
                                ? 'success'
                                : 'processing' ===
                                    (null === S || void 0 === S ? void 0 : S.status) &&
                                  'warning') ||
                              ('overdue' === (null === S || void 0 === S ? void 0 : S.status) &&
                                'rejected') ||
                              'default',
                            sx: { marginLeft: 2 },
                            children: null === S || void 0 === S ? void 0 : S.status,
                          }),
                      ],
                    }),
                    (0, j.jsx)(i.A, {
                      edge: 'end',
                      color: 'inherit',
                      onClick: D,
                      'aria-label': 'close',
                      sx: { color: 'gray', mx: 0 },
                      children: (0, j.jsx)(n.A, { fontSize: 'small' }),
                    }),
                  ],
                }),
              }),
              (0, j.jsx)(x.A, {
                sx: { minWidth: '550px', px: 2, pb: 4 },
                children: (0, j.jsx)(g.Ay, { children: _ }),
              }),
            ],
          }),
        });
      }
    },
    73818: (e, l, t) => {
      t.d(l, { A: () => S });
      var o = t(35475),
        i = t(79456),
        n = t(49633),
        a = t(68738),
        r = t(94814),
        s = t(39652),
        d = t(26353),
        c = t(97334),
        u = t(94496),
        v = t(74600),
        p = t(71716),
        x = t(22590),
        h = t(59229),
        m = t(13877),
        g = t(73705),
        j = t(86386),
        A = t(16236),
        b = t(77804),
        y = t(70074),
        f = t(40846),
        w = t(70579);
      function S(e) {
        var l, t, S, C, P, T, D, k, _;
        let {
          row: R,
          selected: F,
          loading: z,
          colSpan: I,
          handleEditClick: E,
          index: L,
          page: W,
          rowsPerPage: B,
          minimal: O,
          tab: $,
          isDetailsReadAllowed: N,
        } = e;
        const {
            createdAt: V,
            total_price: U,
            type: H,
            partner: q,
            partner_type: K,
            _id: X,
            sale_item: M,
            amount: G,
            other_product: J,
            course: Q,
            school: Y,
            total_price_without_tax: Z,
            total_tax_amount: ee,
            tax_percentage: le,
            total_commission: te,
          } = R,
          oe = (0, i.wA)(),
          ie = (0, h.C)(),
          ne = (0, f.f)(),
          { data: ae } = (0, m.gr)('partnerType'),
          { role: re } = (0, m.B)(),
          se = () => {
            var e;
            switch (H) {
              case 'other':
              case 'partnership':
                return { title: null === J || void 0 === J ? void 0 : J.title, subtitle: '' };
              case 'course':
                return { title: null === Q || void 0 === Q ? void 0 : Q.title, subtitle: '' };
              case 'school':
                return {
                  title:
                    null === Y || void 0 === Y || null === (e = Y.lab_model) || void 0 === e
                      ? void 0
                      : e.title,
                  subtitle: '',
                };
              default:
                return '';
            }
          };
        return (0, w.jsxs)(w.Fragment, {
          children: [
            z
              ? (0, w.jsx)(a.A, {
                  children: (0, w.jsx)(s.A, {
                    colSpan: I + 1,
                    align: 'center',
                    children: (0, w.jsx)(c.A, { size: '16px' }),
                  }),
                })
              : (0, w.jsxs)(a.A, {
                  hover: !0,
                  selected: F,
                  children: [
                    (0, w.jsx)(s.A, {
                      children: (0, w.jsx)(u.A, {
                        sx: { textTransform: 'capitalize', marginLeft: '5px', cursor: 'pointer' },
                        variant: 'caption',
                        onClick: () => E(R),
                        children: (W - 1) * B + L + 1,
                      }),
                    }),
                    (0, w.jsx)(s.A, {
                      children: (0, w.jsx)(d.A, {
                        primary: (0, g.ts)(V),
                        secondary: (0, g.qi)(V),
                        primaryTypographyProps: { typography: 'body2', noWrap: !0 },
                        secondaryTypographyProps: {
                          mt: 0.5,
                          component: 'span',
                          typography: 'caption',
                        },
                      }),
                    }),
                    'country_head' === ae &&
                      ('subpartner' === $ || !$) &&
                      (0, w.jsxs)(s.A, {
                        align: 'left',
                        sx: { display: 'flex', flexDirection: 'column' },
                        children: [
                          (0, w.jsx)(o.N_, {
                            to: x.f.dashboard.partner_view(
                              null === q || void 0 === q ? void 0 : q._id
                            ),
                            children: (0, w.jsx)(u.A, {
                              sx: {
                                textTransform: 'capitalize',
                                fontWeight: 'bold',
                                fontSize: '13px',
                              },
                              variant: 'caption',
                              children: (null === q || void 0 === q ? void 0 : q.name) || '---',
                            }),
                          }),
                          (0, w.jsx)(u.A, {
                            sx: { textTransform: 'capitalize', mt: 0.5 },
                            variant: 'caption',
                            children:
                              (null === K || void 0 === K ? void 0 : K.title) ||
                              (null === q || void 0 === q ? void 0 : q.type) ||
                              '---',
                          }),
                        ],
                      }),
                    (null === M || void 0 === M ? void 0 : M.course) &&
                      (0, w.jsxs)(s.A, {
                        align: 'start',
                        sx: { textTransform: 'capitalize' },
                        children: [
                          (0, w.jsx)(u.A, {
                            variant: 'caption',
                            sx: { textDecoration: 'underline', fontWeight: 600, cursor: 'pointer' },
                            onClick: () => E(R),
                            children:
                              null === M || void 0 === M || null === (l = M.course) || void 0 === l
                                ? void 0
                                : l.title,
                          }),
                          (0, w.jsxs)(u.A, {
                            variant: 'caption',
                            sx: { fontWeight: 600 },
                            onClick: () => E(R),
                            children: [
                              ' ',
                              '(',
                              null === M ||
                              void 0 === M ||
                              null === (t = M.course) ||
                              void 0 === t ||
                              null === (S = t.lab_model) ||
                              void 0 === S
                                ? void 0
                                : S.title,
                              ')',
                            ],
                          }),
                        ],
                      }),
                    (null === M || void 0 === M ? void 0 : M.school) &&
                      (0, w.jsxs)(s.A, {
                        align: 'start',
                        sx: { textTransform: 'capitalize' },
                        children: [
                          (0, w.jsx)(u.A, {
                            variant: 'caption',
                            sx: { textDecoration: 'underline', fontWeight: 600, cursor: 'pointer' },
                            onClick: () => E(R),
                            children:
                              null === M || void 0 === M || null === (C = M.school) || void 0 === C
                                ? void 0
                                : C.name,
                          }),
                          (0, w.jsxs)(u.A, {
                            variant: 'caption',
                            sx: { fontWeight: 600 },
                            onClick: () => E(R),
                            children: [
                              ' ',
                              '(',
                              null === M ||
                              void 0 === M ||
                              null === (P = M.school) ||
                              void 0 === P ||
                              null === (T = P.lab_model) ||
                              void 0 === T
                                ? void 0
                                : T.title,
                              ')',
                            ],
                          }),
                        ],
                      }),
                    (0, w.jsx)(s.A, {
                      align: 'left',
                      sx: { textTransform: 'capitalize' },
                      children: (0, w.jsxs)(u.A, {
                        variant: 'body2',
                        children: [
                          (0, w.jsx)(d.A, {
                            primary: (null === (D = se()) || void 0 === D ? void 0 : D.title) || '',
                            secondary:
                              null !==
                                (k = null === (_ = se()) || void 0 === _ ? void 0 : _.subtitle) &&
                              void 0 !== k
                                ? k
                                : '',
                            primaryTypographyProps: {
                              sx: { maxWidth: 200, wordBreak: 'break-word', whiteSpace: 'normal' },
                              typography: 'body2',
                            },
                            secondaryTypographyProps: {
                              mt: 0.5,
                              component: 'span',
                              typography: 'caption',
                            },
                          }),
                          (0, w.jsx)(A.A, {
                            color: 'school' === H ? 'success' : 'info',
                            children: H,
                          }),
                        ],
                      }),
                    }),
                    ('member' === re || 'super_admin' === re) &&
                      !O &&
                      (0, w.jsx)(s.A, {
                        align: 'left',
                        children: (0, w.jsxs)(v.A, {
                          spacing: 0.5,
                          children: [
                            ' ',
                            (0, w.jsx)(u.A, {
                              sx: {
                                textTransform: 'capitalize',
                                fontWeight: 'bold',
                                fontSize: '13px',
                                marginBottom: 0,
                              },
                              variant: 'caption',
                              children: (null === q || void 0 === q ? void 0 : q.name) || '---',
                            }),
                            (0, w.jsx)(u.A, {
                              sx: { textTransform: 'capitalize', marginBottom: 0 },
                              variant: 'caption',
                              children:
                                null !== q && void 0 !== q && q.type
                                  ? ((de = q.type),
                                    de.replace(/_/g, ' ').replace(/\b\w/g, (e) => e.toUpperCase()))
                                  : '---',
                            }),
                          ],
                        }),
                      }),
                    (0, w.jsx)(s.A, {
                      align: 'left',
                      children: (0, w.jsx)(u.A, {
                        sx: { textTransform: 'capitalize' },
                        variant: 'caption',
                        children: Z
                          ? `\u20b9${null === Z || void 0 === Z ? void 0 : Z.toFixed(2)}`
                          : '---',
                      }),
                    }),
                    (0, w.jsx)(s.A, {
                      align: 'left',
                      children: (0, w.jsxs)(v.A, {
                        direction: 'row',
                        spacing: 0.5,
                        children: [
                          (0, w.jsx)(u.A, {
                            sx: { textTransform: 'capitalize' },
                            variant: 'caption',
                            children: ee
                              ? `\u20b9${null === ee || void 0 === ee ? void 0 : ee.toFixed(2)}`
                              : '---',
                          }),
                          (0, w.jsx)(u.A, { variant: 'caption', children: ee && `(${le}%)` }),
                        ],
                      }),
                    }),
                    (0, w.jsx)(s.A, {
                      children: (0, w.jsxs)(u.A, {
                        sx: { textTransform: 'capitalize', fontWeight: 'bold' },
                        variant: 'caption',
                        children: ['\u20b9 ', G],
                      }),
                    }),
                    ('member' === re || 'super_admin' === re) &&
                      (0, w.jsx)(s.A, {
                        children: (0, w.jsxs)(u.A, {
                          sx: { textTransform: 'capitalize' },
                          variant: 'caption',
                          children: [
                            '\u20b9 ',
                            null === te || void 0 === te ? void 0 : te.toFixed(2),
                          ],
                        }),
                      }),
                    'country_head' === ae &&
                      (0, w.jsx)(s.A, {
                        children: (0, w.jsx)(b.A, {
                          icon: 'solar:eye-bold',
                          onClick: () => E(R),
                          sx: { cursor: 'pointer' },
                        }),
                      }),
                    ('member' === re || 'super_admin' === re) &&
                      (0, w.jsx)(s.A, {
                        align: 'right',
                        sx: { px: 1 },
                        children: (0, w.jsx)(p.A, {
                          disabled: !N,
                          size: 'large',
                          onClick: () => E(R),
                          children: (0, w.jsx)(b.A, {
                            icon: 'solar:eye-bold',
                            sx: { cursor: 'pointer' },
                          }),
                        }),
                      }),
                  ],
                }),
            (0, w.jsx)(f.A, {
              open: ne.open,
              onClose: ne.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: (0, w.jsxs)(r.A, {
                onClick: () => E(R),
                children: [(0, w.jsx)(b.A, { icon: 'solar:eye-bold' }), 'View'],
              }),
            }),
            (0, w.jsx)(y.T, {
              open: ie.value,
              onClose: ie.onFalse,
              title: 'Delete',
              content: `Are you sure want to delete '${U}' ?`,
              action: (0, w.jsx)(n.A, {
                variant: 'contained',
                color: 'error',
                onClick: () =>
                  ((e) => {
                    const l = { dispatch: oe, saleId: e };
                    oe((0, j.dS)(l));
                  })(X),
                children: 'Delete',
              }),
            }),
          ],
        });
        var de;
      }
    },
  },
]);
//# sourceMappingURL=7910.6948db82.chunk.js.map
