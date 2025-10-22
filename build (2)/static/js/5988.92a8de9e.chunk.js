'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [5988],
  {
    25988: (e, l, t) => {
      t.r(l), t.d(l, { default: () => V });
      var o = t(53536),
        i = t(62378),
        n = t(65043),
        a = t(79456),
        s = t(12110),
        r = t(71806),
        d = t(74600),
        u = t(49633),
        c = t(77739),
        v = t(19252),
        p = t(73460),
        x = t(71716),
        h = t(79650),
        m = t(36631),
        g = t(22590),
        A = t(59229),
        j = t(13877),
        b = t(69805),
        y = t(73705),
        f = t(86386),
        C = t(30743),
        w = t(75618),
        P = t(77804),
        S = t(69600),
        k = t(29070),
        T = t(83858),
        D = t(7805),
        _ = t(73818),
        z = t(84575),
        L = t(67784),
        I = t(29013),
        F = t(90310),
        R = t(40360),
        W = t(16236),
        E = t(55900),
        B = t(70579);
      function O(e) {
        var l, t, o, i, n, a, s, r, u, c;
        let { saleFilters: v } = e;
        const p = (0, z.u)(),
          { isMobile: x } = (0, E.Y0)(),
          {
            saleList: h,
            sort: m,
            handleChangeTab: g,
            sortDate: A,
            setSortDate: j,
            handleSetPage: b,
          } = v,
          y = [
            {
              label: 'All',
              value: '',
              color: 'default',
              count:
                null !==
                  (l =
                    null === h || void 0 === h || null === (t = h.saleCounts) || void 0 === t
                      ? void 0
                      : t.AllSalesCount) && void 0 !== l
                  ? l
                  : 0,
            },
            {
              label: 'School Lab',
              value: 'school',
              count:
                null !==
                  (o =
                    null === h || void 0 === h || null === (i = h.saleCounts) || void 0 === i
                      ? void 0
                      : i.schoolSalesCount) && void 0 !== o
                  ? o
                  : 0,
            },
            {
              label: 'Course',
              value: 'course',
              count:
                null !==
                  (n =
                    null === h || void 0 === h || null === (a = h.saleCounts) || void 0 === a
                      ? void 0
                      : a.courseSalesCount) && void 0 !== n
                  ? n
                  : 0,
            },
            {
              label: 'Other Product',
              value: 'other',
              count:
                null !==
                  (s =
                    null === h || void 0 === h || null === (r = h.saleCounts) || void 0 === r
                      ? void 0
                      : r.otherSalesCount) && void 0 !== s
                  ? s
                  : 0,
            },
            {
              label: 'Partnership',
              value: 'partnership',
              count:
                null !==
                  (u =
                    null === h || void 0 === h || null === (c = h.saleCounts) || void 0 === c
                      ? void 0
                      : c.partnershipSalesCount) && void 0 !== u
                  ? u
                  : 0,
            },
          ];
        return (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsxs)(d.A, {
              position: 'relative',
              children: [
                (0, B.jsx)(I.A, {
                  value: m,
                  onChange: (e, l) => g(l),
                  sx: {
                    px: x ? 1 : 2.5,
                    boxShadow: `inset 0 -2px 0 0 ${(0, F.X4)(p.palette.grey[500], 0.08)}`,
                  },
                  children:
                    null === y || void 0 === y
                      ? void 0
                      : y.map((e) =>
                          (0, B.jsx)(
                            R.A,
                            {
                              value: e.value,
                              label: e.label,
                              iconPosition: 'end',
                              icon: (0, B.jsx)(W.A, {
                                variant: 'all' === e.value || e.value === m ? 'filled' : 'soft',
                                color: e.color || 'warning',
                                children: e.count,
                              }),
                            },
                            e.value
                          )
                        ),
                }),
                !x &&
                  (0, B.jsx)(W.A, {
                    variant: 'filled',
                    sx: {
                      textTransform: 'capitalize',
                      backgroundColor: '#00A76F',
                      position: 'absolute',
                      top: 10,
                      right: 20,
                    },
                    children: `Total ${m} Sale Value: \u20b9 ${(null === h || void 0 === h ? void 0 : h.totalSalesAmount) || 0}`,
                  }),
              ],
            }),
            x &&
              (0, B.jsx)(d.A, {
                mt: 2,
                direction: 'row',
                justifyContent: 'end',
                children: (0, B.jsx)(W.A, {
                  variant: 'filled',
                  sx: {
                    textTransform: 'capitalize',
                    backgroundColor: '#00A76F',
                    position: 'absolute',
                    top: 20,
                    right: 20,
                  },
                  children: `Total ${m} Sale Value: \u20b9 ${(null === h || void 0 === h ? void 0 : h.totalSalesAmount) || 0}`,
                }),
              }),
            (0, B.jsxs)(d.A, {
              direction: 'row',
              spacing: 2,
              p: 2,
              children: [
                (0, B.jsx)(L.A, {
                  name: 'date',
                  label: 'From Date',
                  size: 'small',
                  type: 'date',
                  variant: 'filled',
                  InputLabelProps: { shrink: !0 },
                  inputProps: { min: '1000-01-01', max: '9999-12-31' },
                  onChange: (e) => {
                    return (l = e.target.value), b(), void j({ ...A, from: l });
                    var l;
                  },
                }),
                (0, B.jsx)(L.A, {
                  name: 'date',
                  label: 'To Date',
                  size: 'small',
                  type: 'date',
                  variant: 'filled',
                  InputLabelProps: { shrink: !0 },
                  inputProps: { min: '1000-01-01', max: '9999-12-31' },
                  onChange: (e) => {
                    return (l = e.target.value), b(), void j({ ...A, to: l });
                    var l;
                  },
                }),
              ],
            }),
          ],
        });
      }
      var M = t(77357),
        $ = t(50769);
      function V() {
        var e, l, t;
        const z = (0, a.wA)(),
          L = (0, k.Mp)(),
          I = (0, D.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          F = (0, A.C)(),
          { isDetailsReadAllowed: R } = (0, b.J)('SALE'),
          { role: W } = (0, j.B)(),
          {
            loading: E,
            saleList: V,
            excelData: G,
          } = (0, a.d4)((e) => ({
            loading: e.sale.loading,
            saleList: e.sale.saleV3,
            excelData: e.excel.ExcelData,
          })),
          [N, U] = (0, n.useState)(!1),
          [J, q] = (0, n.useState)({}),
          [H, K] = (0, n.useState)(),
          [X, Y] = (0, n.useState)(),
          [Q, Z] = (0, n.useState)(),
          [ee, le] = (0, n.useState)(),
          [te, oe] = (0, n.useState)(),
          [ie, ne] = (0, n.useState)(),
          [ae, se] = (0, n.useState)(),
          [re, de] = (0, n.useState)(''),
          [ue, ce] = (0, n.useState)([]),
          [ve, pe] = (0, n.useState)({ from: '', to: '' }),
          xe = 'admin-sale',
          he = sessionStorage.getItem(`rowsPerPage_${xe}`),
          me = null === V || void 0 === V ? void 0 : V.total;
        console.log('storedRowsPerPage sales>>>', he),
          console.log('table.rowsPerPage sales>>>', I.rowsPerPage);
        const ge = [
          { id: '', label: 'No.' },
          { id: 'createDate', label: 'Date' },
          { id: 'sale_item', label: 'Sale Item' },
        ];
        ('member' !== W && 'super_admin' !== W) || ge.push({ id: 'partner', label: 'Partner' }),
          ge.push(
            { id: 'amount', label: 'Amount (Excl.Tax)' },
            { id: 'tax', label: 'Tax' },
            { id: 'total_price', label: 'Total' },
            { id: 'commission', label: 'Commission' },
            { id: '', label: '' }
          ),
          (0, n.useEffect)(() => {
            const e = {
                partnerFilterValue: {
                  search: H,
                  partnerType: null === Q || void 0 === Q ? void 0 : Q.value,
                  type: X,
                  country: null === ee || void 0 === ee ? void 0 : ee.value,
                  state: null === te || void 0 === te ? void 0 : te.value,
                  district: null === ie || void 0 === ie ? void 0 : ie.value,
                  taluk: null === ae || void 0 === ae ? void 0 : ae.value,
                },
              },
              l = {
                page: I.page + 1,
                limit: he || I.rowsPerPage,
                type: re,
                date: ve,
                state: e || {},
                dispatch: z,
              };
            z((0, f.ab)(l));
          }, [z, re, ve, I.page, I.rowsPerPage, he, H, Q, X, ee, te, ie, ae]),
          (0, n.useEffect)(() => {
            ce(null === V || void 0 === V ? void 0 : V.sales);
          }, [V]);
        const Ae = (e) => {
            e && q(e), U(!0);
          },
          je = I.dense ? 56 : 76,
          be =
            (null !== ue && void 0 !== ue && ue.length,
            !(null !== ue && void 0 !== ue && ue.length));
        (0, n.useEffect)(() => {
          const e = {
              partnerFilterValue: {
                search: H,
                partnerType: null === Q || void 0 === Q ? void 0 : Q.value,
                type: X,
                country: null === ee || void 0 === ee ? void 0 : ee.value,
                state: null === te || void 0 === te ? void 0 : te.value,
                district: null === ie || void 0 === ie ? void 0 : ie.value,
                taluk: null === ae || void 0 === ae ? void 0 : ae.value,
              },
            },
            l = { module_type: 'sale', date: ve, type: re, state: e || {}, dispatch: z };
          z((0, w.pV)(l));
        }, [
          z,
          null === ee || void 0 === ee ? void 0 : ee.value,
          null === ie || void 0 === ie ? void 0 : ie.value,
          H,
          null === te || void 0 === te ? void 0 : te.value,
          null === ae || void 0 === ae ? void 0 : ae.value,
          null === Q || void 0 === Q ? void 0 : Q.value,
          re,
          ve,
          X,
        ]);
        const ye = (e) => {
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
          fe = (0, o.map)(null === G || void 0 === G ? void 0 : G.sales, (e, l) => {
            var t, o, i, n, a, s;
            return {
              sl: l,
              date: (0, y.ts)(null === e || void 0 === e ? void 0 : e.createdAt),
              item:
                null !== (t = null === (o = ye(e)) || void 0 === o ? void 0 : o.title) &&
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
                    null === e || void 0 === e || null === (s = e.partner) || void 0 === s
                      ? void 0
                      : s.name) && void 0 !== a
                  ? a
                  : '',
              status: null === e || void 0 === e ? void 0 : e.status,
            };
          }),
          Ce = () => {
            I.setPage(0);
          },
          we = {
            setPartnerSearchText: K,
            setType: Y,
            setPartnerType: Z,
            setPartnerCountry: le,
            setPartnerState: oe,
            setPartnerDistrict: ne,
            setPartnerTaluk: se,
            type: X,
            parnterCountry: ee,
            partnerState: te,
            partnerDistrict: ie,
            handleSetPage: Ce,
          },
          Pe = {
            saleList: V,
            sort: re,
            handleChangeTab: (e) => {
              de(e), Ce();
            },
            sortDate: ve,
            setSortDate: pe,
            handleSetPage: Ce,
          };
        return (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsx)(C.t, { title: 'Sale' }),
            N && (0, B.jsx)(M.A, { saleData: J, setSaleId: q, setOpen: U, open: N }),
            (0, B.jsxs)(v.A, {
              maxWidth: !L.themeStretch && 'xl',
              children: [
                (0, B.jsx)(T.A, {
                  heading: 'Sales',
                  links: [{ name: 'Dashboard', href: g.f.dashboard.root }, { name: 'Sale' }],
                  action: (0, B.jsx)(d.A, {
                    spacing: 2,
                    flexDirection: 'row',
                    alignItems: 'center',
                    children:
                      G &&
                      (null === G || void 0 === G ? void 0 : G.sales) &&
                      (null === G || void 0 === G || null === (e = G.sales) || void 0 === e
                        ? void 0
                        : e.length) > 0 &&
                      (0, B.jsx)(u.A, {
                        sx: {
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                        },
                        children: (0, B.jsxs)(i.CSVLink, {
                          data: fe,
                          headers: [
                            { label: 'sl', key: 'sl' },
                            { label: 'Date', key: 'date' },
                            { label: 'Item', key: 'item' },
                            { label: 'Type', key: 'type' },
                            { label: 'Amount', key: 'amount' },
                            { label: 'Partner', key: 'partner' },
                            { label: 'Status', key: 'status' },
                          ],
                          filename: 'Sale-List.csv',
                          style: {
                            textDecoration: 'none',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                          },
                          children: [
                            (0, B.jsx)(m.A, { sx: { marginRight: '5px' } }),
                            ' Download (',
                            null === G || void 0 === G ? void 0 : G.sales.length,
                            ')',
                          ],
                        }),
                      }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, B.jsxs)(s.A, {
                  children: [
                    (0, B.jsx)($.A, { partnerFilters: we }),
                    (0, B.jsx)(O, { saleFilters: Pe }),
                    (0, B.jsxs)(h.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: [
                        (0, B.jsx)(D.Uv, {
                          dense: I.dense,
                          numSelected:
                            null === (l = I.selected) || void 0 === l ? void 0 : l.length,
                          rowCount: null === ue || void 0 === ue ? void 0 : ue.length,
                          onSelectAllRows: (e) => {
                            I.onSelectAllRows(
                              e,
                              ue.map((e) => e.id)
                            );
                          },
                          action: (0, B.jsxs)(d.A, {
                            direction: 'row',
                            children: [
                              (0, B.jsx)(c.A, {
                                title: 'Sent',
                                children: (0, B.jsx)(x.A, {
                                  color: 'primary',
                                  children: (0, B.jsx)(P.A, { icon: 'iconamoon:send-fill' }),
                                }),
                              }),
                              (0, B.jsx)(c.A, {
                                title: 'Download',
                                children: (0, B.jsx)(x.A, {
                                  color: 'primary',
                                  children: (0, B.jsx)(P.A, { icon: 'eva:download-outline' }),
                                }),
                              }),
                              (0, B.jsx)(c.A, {
                                title: 'Print',
                                children: (0, B.jsx)(x.A, {
                                  color: 'primary',
                                  children: (0, B.jsx)(P.A, {
                                    icon: 'solar:printer-minimalistic-bold',
                                  }),
                                }),
                              }),
                              (0, B.jsx)(c.A, {
                                title: 'Delete',
                                children: (0, B.jsx)(x.A, {
                                  color: 'primary',
                                  onClick: F.onTrue,
                                  children: (0, B.jsx)(P.A, { icon: 'solar:trash-bin-trash-bold' }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, B.jsx)(S.A, {
                          children: (0, B.jsxs)(r.A, {
                            size: I.dense ? 'small' : 'medium',
                            sx: { minWidth: 800 },
                            children: [
                              (0, B.jsx)(D.er, {
                                order: I.order,
                                orderBy: I.orderBy,
                                headLabel: ge,
                                rowCount: null === ue || void 0 === ue ? void 0 : ue.length,
                                numSelected:
                                  null === (t = I.selected) || void 0 === t ? void 0 : t.length,
                                onSort: I.onSort,
                              }),
                              (0, B.jsx)(p.A, {
                                children: (ue || []).map((e, l) => {
                                  var t;
                                  return (0, B.jsx)(
                                    _.A,
                                    {
                                      index: l,
                                      page: I.page + 1,
                                      rowsPerPage: he || I.rowsPerPage || 5,
                                      handleEditClick: Ae,
                                      row: e,
                                      selected:
                                        null === I ||
                                        void 0 === I ||
                                        null === (t = I.selected) ||
                                        void 0 === t
                                          ? void 0
                                          : t.includes(e.id),
                                      onSelectRow: () => I.onSelectRow(e.id),
                                      loading: E,
                                      colSpan: null === ge || void 0 === ge ? void 0 : ge.length,
                                      isDetailsReadAllowed: R,
                                    },
                                    e.id
                                  );
                                }),
                              }),
                              (0, B.jsx)(D.dO, {
                                height: je,
                                emptyRows: (0, D.xl)(
                                  I.page,
                                  I.rowsPerPage,
                                  null === ue || void 0 === ue ? void 0 : ue.length
                                ),
                              }),
                              (0, B.jsx)(D.Sm, { notFound: be }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, B.jsx)(D.We, {
                      count: me || 0,
                      page: I.page,
                      rowsPerPage: I.rowsPerPage,
                      onPageChange: I.onChangePage,
                      identifier: xe,
                      onRowsPerPageChange: I.onChangeRowsPerPage,
                      dense: I.dense,
                      onChangeDense: I.onChangeDense,
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
    },
    50769: (e, l, t) => {
      t.d(l, { A: () => b });
      var o = t(65043),
        i = t(79456),
        n = t(45376),
        a = t(74600),
        s = t(49633),
        r = t(96446),
        d = t(67784),
        u = t(51787),
        c = t(52101),
        v = t(58293),
        p = t(71108),
        x = t(55),
        h = t(22227),
        m = t(28853),
        g = t(77804),
        A = t(29070),
        j = t(70579);
      function b(e) {
        let { partnerFilters: l } = e;
        const t = (0, A.Mp)(),
          {
            talukList: b,
            countryList: y,
            districtList: f,
            stateList: C,
            partnerTypes: w,
          } = (0, i.d4)((e) => ({
            countryList: e.country.country,
            stateList: e.address.state,
            districtList: e.address.district,
            talukList: e.taluk.taluk,
            partnerTypes: e.partnerType.partnerType,
          })),
          {
            setPartnerSearchText: P,
            setType: S,
            setPartnerType: k,
            setPartnerCountry: T,
            setPartnerState: D,
            setPartnerDistrict: _,
            setPartnerTaluk: z,
            type: L,
            parnterCountry: I,
            partnerState: F,
            partnerDistrict: R,
            handleSetPage: W,
          } = l,
          E = (0, i.wA)(),
          [B, O] = (0, o.useState)(!1),
          [M, $] = (0, o.useState)(''),
          [V, G] = (0, o.useState)(''),
          [N, U] = (0, o.useState)(''),
          [J, q] = (0, o.useState)(''),
          [H, K] = (0, o.useState)('');
        (0, o.useEffect)(() => {
          if (B) {
            const e = { search: M, dispatch: E };
            E((0, x.Up)(e));
          }
        }, [E, M, B]);
        const X = [
            { label: 'All', value: '' },
            ...((null === y || void 0 === y ? void 0 : y.countries) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          Y = (e) => {
            $(e.target.value);
          };
        (0, o.useEffect)(() => {
          if (B) {
            const e = {
              countryId: null === I || void 0 === I ? void 0 : I.value,
              search: V,
              dispatch: E,
            };
            E((0, m.J)(e));
          }
        }, [V, null === I || void 0 === I ? void 0 : I.value, B, E]);
        const Q = [
            { label: 'All', value: '' },
            ...((null === C || void 0 === C ? void 0 : C.states) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          Z = (e) => {
            G(e.target.value);
          };
        (0, o.useEffect)(() => {
          if (B) {
            const e = {
              stateId: null === F || void 0 === F ? void 0 : F.value,
              search: N,
              dispatch: E,
            };
            E((0, m.I)(e));
          }
        }, [E, null === F || void 0 === F ? void 0 : F.value, N, B]);
        const ee = [
            { label: 'All', value: '' },
            ...((null === f || void 0 === f ? void 0 : f.districts) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          le = (e) => {
            U(e.target.value);
          };
        (0, o.useEffect)(() => {
          if (B) {
            const e = {
              district: null === R || void 0 === R ? void 0 : R.value,
              search: J,
              dispatch: E,
            };
            E((0, p.bs)(e));
          }
        }, [E, null === R || void 0 === R ? void 0 : R.value, J, B]);
        const te = [
            { label: 'All', value: '' },
            ...((null === b || void 0 === b ? void 0 : b.taluks) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          oe = (e) => {
            q(e.target.value);
          };
        (0, o.useEffect)(() => {
          if (B) {
            const e = { search: H, dispatch: E };
            E((0, h.sN)(e));
          }
        }, [E, H, B]);
        const ie = [
            { label: 'All', value: '' },
            ...(w.partnerTypes || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          ne = (e) => {
            K(e.target.value);
          };
        return (0, j.jsxs)(a.A, {
          direction: 'column',
          spacing: 0.3,
          alignItems: 'start',
          px: 3,
          pt: 2,
          mb: B ? 1.5 : 0,
          children: [
            (0, j.jsx)(a.A, {
              mb: 2,
              children: (0, j.jsx)(s.A, {
                size: 'small',
                sx: { backgroundColor: '#FFAB0014', color: '#B76E00' },
                onClick: () => O(!B),
                endIcon: B ? (0, j.jsx)(c.A, {}) : (0, j.jsx)(v.A, {}),
                children: 'Partner Filters',
              }),
            }),
            B &&
              (0, j.jsxs)(a.A, {
                spacing: 2,
                p: 2,
                sx: {
                  backgroundColor:
                    'dark' === (null === t || void 0 === t ? void 0 : t.themeMode)
                      ? 'unset'
                      : '#F4F6F8',
                  borderRadius: '12px',
                  width: '100%',
                  border:
                    'dark' === (null === t || void 0 === t ? void 0 : t.themeMode)
                      ? '1px solid #7a7a7a'
                      : 'unset',
                },
                children: [
                  (0, j.jsxs)(r.A, {
                    columnGap: 1.7,
                    rowGap: 2,
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: 'repeat(1, 1fr)',
                      sm: 'repeat(1, 1fr)',
                      md: 'repeat(3, 1fr)',
                      lg: 'repeat(3, 1fr)',
                    },
                    children: [
                      (0, j.jsx)(d.A, {
                        fullWidth: !0,
                        size: 'small',
                        onChange: (e) => {
                          P(e.target.value), W();
                        },
                        placeholder: 'Search Partner',
                        className:
                          'dark' === (null === t || void 0 === t ? void 0 : t.themeMode)
                            ? ''
                            : 'custom-search',
                        InputProps: {
                          startAdornment: (0, j.jsx)(u.A, {
                            position: 'start',
                            children: (0, j.jsx)(g.A, {
                              icon: 'eva:search-fill',
                              sx: { color: 'text.disabled' },
                            }),
                          }),
                        },
                      }),
                      (0, j.jsx)(n.A, {
                        options: [
                          { label: 'All', value: '' },
                          { label: 'Company Promoter', value: 'affiliate' },
                          { label: 'Learning Center', value: 'franchise' },
                          { label: 'Sub Partner', value: 'sub_head' },
                          { label: 'Partner', value: 'country_head' },
                        ],
                        size: 'small',
                        onChange: (e, l) => {
                          return S(null === (t = l) || void 0 === t ? void 0 : t.value), void W();
                          var t;
                        },
                        getOptionLabel: (e) => e.label,
                        sx: {
                          flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                          backgroundColor:
                            'dark' === (null === t || void 0 === t ? void 0 : t.themeMode)
                              ? 'unset'
                              : 'white',
                          borderRadius: 1,
                        },
                        renderInput: (e) =>
                          (0, j.jsx)(d.A, {
                            ...e,
                            label: 'Type',
                            inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                          }),
                      }),
                      'sub_head' === L &&
                        (0, j.jsx)(n.A, {
                          options: ie,
                          size: 'small',
                          onChange: (e, l) => (k(l), void W()),
                          getOptionLabel: (e) => e.label,
                          sx: {
                            flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                            backgroundColor:
                              'dark' === (null === t || void 0 === t ? void 0 : t.themeMode)
                                ? 'unset'
                                : 'white',
                            borderRadius: 1,
                          },
                          renderInput: (e) =>
                            (0, j.jsx)(d.A, {
                              ...e,
                              label: 'Partner Type',
                              onChange: ne,
                              inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                            }),
                        }),
                    ],
                  }),
                  (0, j.jsxs)(r.A, {
                    columnGap: 1.7,
                    rowGap: 2,
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: 'repeat(1, 1fr)',
                      sm: 'repeat(1, 1fr)',
                      md: 'repeat(2, 1fr)',
                      lg: 'repeat(4, 1fr)',
                    },
                    children: [
                      (0, j.jsx)(n.A, {
                        id: 'country-select-demo',
                        size: 'small',
                        options: X,
                        autoHighlight: !0,
                        getOptionLabel: (e) => e.label,
                        onChange: (e, l) => {
                          T(l), W();
                        },
                        sx: {
                          flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                          backgroundColor:
                            'dark' === (null === t || void 0 === t ? void 0 : t.themeMode)
                              ? 'unset'
                              : 'white',
                          borderRadius: 1,
                        },
                        renderInput: (e) =>
                          (0, j.jsx)(d.A, {
                            ...e,
                            label: 'Partner Country',
                            onChange: Y,
                            inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                          }),
                      }),
                      (0, j.jsx)(n.A, {
                        options: Q,
                        size: 'small',
                        onChange: (e, l) => (D(l), void W()),
                        sx: {
                          flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                          backgroundColor:
                            'dark' === (null === t || void 0 === t ? void 0 : t.themeMode)
                              ? 'unset'
                              : 'white',
                          borderRadius: 1,
                        },
                        getOptionLabel: (e) => e.label,
                        renderInput: (e) =>
                          (0, j.jsx)(d.A, { ...e, onChange: Z, label: 'Partner State' }),
                      }),
                      (0, j.jsx)(n.A, {
                        options: ee,
                        size: 'small',
                        onChange: (e, l) => (_(l), void W()),
                        sx: {
                          flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                          backgroundColor:
                            'dark' === (null === t || void 0 === t ? void 0 : t.themeMode)
                              ? 'unset'
                              : 'white',
                          borderRadius: 1,
                        },
                        getOptionLabel: (e) => e.label,
                        renderInput: (e) =>
                          (0, j.jsx)(d.A, { ...e, onChange: le, label: 'Partner District' }),
                      }),
                      (0, j.jsx)(n.A, {
                        options: te,
                        size: 'small',
                        onChange: (e, l) => (z(l), void W()),
                        sx: {
                          flex: { xs: '1 1 100%', sm: '1 1 calc(25% - 16px)' },
                          backgroundColor:
                            'dark' === (null === t || void 0 === t ? void 0 : t.themeMode)
                              ? 'unset'
                              : 'white',
                          borderRadius: 1,
                        },
                        getOptionLabel: (e) => e.label,
                        renderInput: (e) =>
                          (0, j.jsx)(d.A, { ...e, onChange: oe, label: 'Partner Taluk' }),
                      }),
                    ],
                  }),
                ],
              }),
          ],
        });
      }
    },
    77357: (e, l, t) => {
      t.d(l, { A: () => j });
      var o = t(26240),
        i = t(71716),
        n = t(74802),
        a = t(26353),
        s = t(30344),
        r = t(74600),
        d = t(68903),
        u = t(94496),
        c = t(83462),
        v = t(4219),
        p = t(96446),
        x = t(35316),
        h = t(81145),
        m = t(16236),
        g = t(77105),
        A = t(70579);
      function j(e) {
        var l, t, j, b, y;
        let { open: f, setOpen: C, saleData: w, setSaleId: P } = e;
        const S = (0, o.A)(),
          k = (0, s.A)(S.breakpoints.down('md'));
        console.log(w);
        const T = () => {
            C(!1), P({});
          },
          D = () => {
            var e, l, t;
            switch (null === w || void 0 === w ? void 0 : w.type) {
              case 'other':
                return {
                  title:
                    null === w || void 0 === w || null === (e = w.other_product) || void 0 === e
                      ? void 0
                      : e.title,
                  subtitle: 'Other Product',
                };
              case 'course':
                return {
                  title:
                    null === w || void 0 === w || null === (l = w.course) || void 0 === l
                      ? void 0
                      : l.title,
                  subtitle: 'Course',
                };
              case 'school':
                return {
                  title:
                    null === w || void 0 === w || null === (t = w.school) || void 0 === t
                      ? void 0
                      : t.name,
                  subtitle: 'School',
                };
              default:
                return '';
            }
          },
          _ = (0, A.jsxs)(r.A, {
            spacing: 3,
            sx: {},
            children: [
              (0, A.jsxs)(r.A, {
                sx: {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px dotted #ccc',
                  paddingBottom: '1.5rem',
                },
                children: [
                  (0, A.jsxs)(r.A, {
                    sx: { display: 'flex', flexDirection: 'row' },
                    children: [
                      (0, A.jsx)(d.Ay, {
                        item: !0,
                        children:
                          null !== w &&
                          void 0 !== w &&
                          null !== (l = w.course) &&
                          void 0 !== l &&
                          l.images &&
                          (null === w || void 0 === w || null === (t = w.course) || void 0 === t
                            ? void 0
                            : t.images.length) > 0
                            ? (0, A.jsx)('img', {
                                style: { width: '48px', height: '48px', borderRadius: '12px' },
                                src:
                                  null === w ||
                                  void 0 === w ||
                                  null === (j = w.course) ||
                                  void 0 === j
                                    ? void 0
                                    : j.images[0].url,
                                alt: 'course img',
                              })
                            : (0, A.jsx)('img', {
                                style: { width: '48px', height: '48px', borderRadius: '12px' },
                                src: h,
                                alt: 'default img',
                              }),
                      }),
                      (0, A.jsx)(d.Ay, {
                        item: !0,
                        sx: { display: 'flex', flexDirection: 'column', marginLeft: '1rem' },
                        children: (0, A.jsx)(a.A, {
                          primary: null === (b = D()) || void 0 === b ? void 0 : b.title,
                          secondary: null === (y = D()) || void 0 === y ? void 0 : y.subtitle,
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
                  (0, A.jsx)(d.Ay, {
                    children: (0, A.jsxs)(u.A, {
                      variant: 'subtitle2',
                      children: [' \u20b9 ', null === w || void 0 === w ? void 0 : w.amount],
                    }),
                  }),
                ],
              }),
              (0, A.jsx)(r.A, {
                sx: { justifyContent: 'space-between' },
                children: (0, A.jsxs)(r.A, {
                  sx: { flexDirection: 'column', marginLeft: 'auto' },
                  children: [
                    (null === w || void 0 === w ? void 0 : w.discount) &&
                      (0, A.jsxs)(d.Ay, {
                        sx: {
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '8px',
                        },
                        children: [
                          (0, A.jsx)(d.Ay, {
                            sx: { minWidth: '100px', display: 'flex', justifyContent: 'flex-end' },
                            children: (0, A.jsx)(u.A, {
                              variant: 'body2',
                              sx: { color: '#919EAB' },
                              children: 'Discount',
                            }),
                          }),
                          (0, A.jsxs)(d.Ay, {
                            sx: { minWidth: '150px', display: 'flex', justifyContent: 'flex-end' },
                            children: [
                              ' ',
                              (0, A.jsxs)(u.A, {
                                variant: 'subtitle2',
                                sx: { color: '#22C55E' },
                                children: [
                                  '\u20b9 ',
                                  null === w || void 0 === w ? void 0 : w.discount,
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    (null === w || void 0 === w ? void 0 : w.amount) &&
                      (0, A.jsxs)(d.Ay, {
                        sx: {
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                        children: [
                          (0, A.jsx)(d.Ay, {
                            sx: { minWidth: '100px', display: 'flex', justifyContent: 'flex-end' },
                            children: (0, A.jsx)(u.A, { variant: 'subtitle2', children: 'Total' }),
                          }),
                          (0, A.jsx)(d.Ay, {
                            sx: { minWidth: '150px', display: 'flex', justifyContent: 'flex-end' },
                            children: (0, A.jsxs)(u.A, {
                              variant: 'subtitle2',
                              children: ['\u20b9 ', null === w || void 0 === w ? void 0 : w.amount],
                            }),
                          }),
                        ],
                      }),
                  ],
                }),
              }),
            ],
          });
        return (0, A.jsx)('div', {
          children: (0, A.jsxs)(c.A, {
            fullScreen: k,
            open: f,
            onClose: T,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, A.jsx)(v.A, {
                id: 'responsive-dialog-title',
                children: (0, A.jsxs)(r.A, {
                  sx: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                  },
                  children: [
                    (0, A.jsxs)(p.A, {
                      sx: {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexDirection: 'row',
                      },
                      children: [
                        (0, A.jsx)(u.A, { variant: 'subtitle2', children: 'Sale Items Details' }),
                        (null === w || void 0 === w ? void 0 : w.status) &&
                          (0, A.jsx)(m.A, {
                            variant: 'soft',
                            color:
                              ('approved' === (null === w || void 0 === w ? void 0 : w.status)
                                ? 'success'
                                : 'processing' ===
                                    (null === w || void 0 === w ? void 0 : w.status) &&
                                  'warning') ||
                              ('overdue' === (null === w || void 0 === w ? void 0 : w.status) &&
                                'rejected') ||
                              'default',
                            sx: { marginLeft: 2 },
                            children: null === w || void 0 === w ? void 0 : w.status,
                          }),
                      ],
                    }),
                    (0, A.jsx)(i.A, {
                      edge: 'end',
                      color: 'inherit',
                      onClick: T,
                      'aria-label': 'close',
                      sx: { color: 'gray', mx: 0 },
                      children: (0, A.jsx)(n.A, { fontSize: 'small' }),
                    }),
                  ],
                }),
              }),
              (0, A.jsx)(x.A, {
                sx: { minWidth: '550px', px: 2, pb: 4 },
                children: (0, A.jsx)(g.Ay, { children: _ }),
              }),
            ],
          }),
        });
      }
    },
    73818: (e, l, t) => {
      t.d(l, { A: () => w });
      var o = t(35475),
        i = t(79456),
        n = t(49633),
        a = t(68738),
        s = t(94814),
        r = t(39652),
        d = t(26353),
        u = t(97334),
        c = t(94496),
        v = t(74600),
        p = t(71716),
        x = t(22590),
        h = t(59229),
        m = t(13877),
        g = t(73705),
        A = t(86386),
        j = t(16236),
        b = t(77804),
        y = t(70074),
        f = t(40846),
        C = t(70579);
      function w(e) {
        var l, t, w, P, S, k, T, D, _;
        let {
          row: z,
          selected: L,
          loading: I,
          colSpan: F,
          handleEditClick: R,
          index: W,
          page: E,
          rowsPerPage: B,
          minimal: O,
          tab: M,
          isDetailsReadAllowed: $,
        } = e;
        const {
            createdAt: V,
            total_price: G,
            type: N,
            partner: U,
            partner_type: J,
            _id: q,
            sale_item: H,
            amount: K,
            other_product: X,
            course: Y,
            school: Q,
            total_price_without_tax: Z,
            total_tax_amount: ee,
            tax_percentage: le,
            total_commission: te,
          } = z,
          oe = (0, i.wA)(),
          ie = (0, h.C)(),
          ne = (0, f.f)(),
          { data: ae } = (0, m.gr)('partnerType'),
          { role: se } = (0, m.B)(),
          re = () => {
            var e;
            switch (N) {
              case 'other':
              case 'partnership':
                return { title: null === X || void 0 === X ? void 0 : X.title, subtitle: '' };
              case 'course':
                return { title: null === Y || void 0 === Y ? void 0 : Y.title, subtitle: '' };
              case 'school':
                return {
                  title:
                    null === Q || void 0 === Q || null === (e = Q.lab_model) || void 0 === e
                      ? void 0
                      : e.title,
                  subtitle: '',
                };
              default:
                return '';
            }
          };
        return (0, C.jsxs)(C.Fragment, {
          children: [
            I
              ? (0, C.jsx)(a.A, {
                  children: (0, C.jsx)(r.A, {
                    colSpan: F + 1,
                    align: 'center',
                    children: (0, C.jsx)(u.A, { size: '16px' }),
                  }),
                })
              : (0, C.jsxs)(a.A, {
                  hover: !0,
                  selected: L,
                  children: [
                    (0, C.jsx)(r.A, {
                      children: (0, C.jsx)(c.A, {
                        sx: { textTransform: 'capitalize', marginLeft: '5px', cursor: 'pointer' },
                        variant: 'caption',
                        onClick: () => R(z),
                        children: (E - 1) * B + W + 1,
                      }),
                    }),
                    (0, C.jsx)(r.A, {
                      children: (0, C.jsx)(d.A, {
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
                      ('subpartner' === M || !M) &&
                      (0, C.jsxs)(r.A, {
                        align: 'left',
                        sx: { display: 'flex', flexDirection: 'column' },
                        children: [
                          (0, C.jsx)(o.N_, {
                            to: x.f.dashboard.partner_view(
                              null === U || void 0 === U ? void 0 : U._id
                            ),
                            children: (0, C.jsx)(c.A, {
                              sx: {
                                textTransform: 'capitalize',
                                fontWeight: 'bold',
                                fontSize: '13px',
                              },
                              variant: 'caption',
                              children: (null === U || void 0 === U ? void 0 : U.name) || '---',
                            }),
                          }),
                          (0, C.jsx)(c.A, {
                            sx: { textTransform: 'capitalize', mt: 0.5 },
                            variant: 'caption',
                            children:
                              (null === J || void 0 === J ? void 0 : J.title) ||
                              (null === U || void 0 === U ? void 0 : U.type) ||
                              '---',
                          }),
                        ],
                      }),
                    (null === H || void 0 === H ? void 0 : H.course) &&
                      (0, C.jsxs)(r.A, {
                        align: 'start',
                        sx: { textTransform: 'capitalize' },
                        children: [
                          (0, C.jsx)(c.A, {
                            variant: 'caption',
                            sx: { textDecoration: 'underline', fontWeight: 600, cursor: 'pointer' },
                            onClick: () => R(z),
                            children:
                              null === H || void 0 === H || null === (l = H.course) || void 0 === l
                                ? void 0
                                : l.title,
                          }),
                          (0, C.jsxs)(c.A, {
                            variant: 'caption',
                            sx: { fontWeight: 600 },
                            onClick: () => R(z),
                            children: [
                              ' ',
                              '(',
                              null === H ||
                              void 0 === H ||
                              null === (t = H.course) ||
                              void 0 === t ||
                              null === (w = t.lab_model) ||
                              void 0 === w
                                ? void 0
                                : w.title,
                              ')',
                            ],
                          }),
                        ],
                      }),
                    (null === H || void 0 === H ? void 0 : H.school) &&
                      (0, C.jsxs)(r.A, {
                        align: 'start',
                        sx: { textTransform: 'capitalize' },
                        children: [
                          (0, C.jsx)(c.A, {
                            variant: 'caption',
                            sx: { textDecoration: 'underline', fontWeight: 600, cursor: 'pointer' },
                            onClick: () => R(z),
                            children:
                              null === H || void 0 === H || null === (P = H.school) || void 0 === P
                                ? void 0
                                : P.name,
                          }),
                          (0, C.jsxs)(c.A, {
                            variant: 'caption',
                            sx: { fontWeight: 600 },
                            onClick: () => R(z),
                            children: [
                              ' ',
                              '(',
                              null === H ||
                              void 0 === H ||
                              null === (S = H.school) ||
                              void 0 === S ||
                              null === (k = S.lab_model) ||
                              void 0 === k
                                ? void 0
                                : k.title,
                              ')',
                            ],
                          }),
                        ],
                      }),
                    (0, C.jsx)(r.A, {
                      align: 'left',
                      sx: { textTransform: 'capitalize' },
                      children: (0, C.jsxs)(c.A, {
                        variant: 'body2',
                        children: [
                          (0, C.jsx)(d.A, {
                            primary: (null === (T = re()) || void 0 === T ? void 0 : T.title) || '',
                            secondary:
                              null !==
                                (D = null === (_ = re()) || void 0 === _ ? void 0 : _.subtitle) &&
                              void 0 !== D
                                ? D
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
                          (0, C.jsx)(j.A, {
                            color: 'school' === N ? 'success' : 'info',
                            children: N,
                          }),
                        ],
                      }),
                    }),
                    ('member' === se || 'super_admin' === se) &&
                      !O &&
                      (0, C.jsx)(r.A, {
                        align: 'left',
                        children: (0, C.jsxs)(v.A, {
                          spacing: 0.5,
                          children: [
                            ' ',
                            (0, C.jsx)(c.A, {
                              sx: {
                                textTransform: 'capitalize',
                                fontWeight: 'bold',
                                fontSize: '13px',
                                marginBottom: 0,
                              },
                              variant: 'caption',
                              children: (null === U || void 0 === U ? void 0 : U.name) || '---',
                            }),
                            (0, C.jsx)(c.A, {
                              sx: { textTransform: 'capitalize', marginBottom: 0 },
                              variant: 'caption',
                              children:
                                null !== U && void 0 !== U && U.type
                                  ? ((de = U.type),
                                    de.replace(/_/g, ' ').replace(/\b\w/g, (e) => e.toUpperCase()))
                                  : '---',
                            }),
                          ],
                        }),
                      }),
                    (0, C.jsx)(r.A, {
                      align: 'left',
                      children: (0, C.jsx)(c.A, {
                        sx: { textTransform: 'capitalize' },
                        variant: 'caption',
                        children: Z
                          ? `\u20b9${null === Z || void 0 === Z ? void 0 : Z.toFixed(2)}`
                          : '---',
                      }),
                    }),
                    (0, C.jsx)(r.A, {
                      align: 'left',
                      children: (0, C.jsxs)(v.A, {
                        direction: 'row',
                        spacing: 0.5,
                        children: [
                          (0, C.jsx)(c.A, {
                            sx: { textTransform: 'capitalize' },
                            variant: 'caption',
                            children: ee
                              ? `\u20b9${null === ee || void 0 === ee ? void 0 : ee.toFixed(2)}`
                              : '---',
                          }),
                          (0, C.jsx)(c.A, { variant: 'caption', children: ee && `(${le}%)` }),
                        ],
                      }),
                    }),
                    (0, C.jsx)(r.A, {
                      children: (0, C.jsxs)(c.A, {
                        sx: { textTransform: 'capitalize', fontWeight: 'bold' },
                        variant: 'caption',
                        children: ['\u20b9 ', K],
                      }),
                    }),
                    ('member' === se || 'super_admin' === se) &&
                      (0, C.jsx)(r.A, {
                        children: (0, C.jsxs)(c.A, {
                          sx: { textTransform: 'capitalize' },
                          variant: 'caption',
                          children: [
                            '\u20b9 ',
                            null === te || void 0 === te ? void 0 : te.toFixed(2),
                          ],
                        }),
                      }),
                    'country_head' === ae &&
                      (0, C.jsx)(r.A, {
                        children: (0, C.jsx)(b.A, {
                          icon: 'solar:eye-bold',
                          onClick: () => R(z),
                          sx: { cursor: 'pointer' },
                        }),
                      }),
                    ('member' === se || 'super_admin' === se) &&
                      (0, C.jsx)(r.A, {
                        align: 'right',
                        sx: { px: 1 },
                        children: (0, C.jsx)(p.A, {
                          disabled: !$,
                          size: 'large',
                          onClick: () => R(z),
                          children: (0, C.jsx)(b.A, {
                            icon: 'solar:eye-bold',
                            sx: { cursor: 'pointer' },
                          }),
                        }),
                      }),
                  ],
                }),
            (0, C.jsx)(f.A, {
              open: ne.open,
              onClose: ne.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: (0, C.jsxs)(s.A, {
                onClick: () => R(z),
                children: [(0, C.jsx)(b.A, { icon: 'solar:eye-bold' }), 'View'],
              }),
            }),
            (0, C.jsx)(y.T, {
              open: ie.value,
              onClose: ie.onFalse,
              title: 'Delete',
              content: `Are you sure want to delete '${G}' ?`,
              action: (0, C.jsx)(n.A, {
                variant: 'contained',
                color: 'error',
                onClick: () =>
                  ((e) => {
                    const l = { dispatch: oe, saleId: e };
                    oe((0, A.dS)(l));
                  })(q),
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
//# sourceMappingURL=5988.92a8de9e.chunk.js.map
