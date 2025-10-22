'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [8087],
  {
    88087: (e, l, o) => {
      o.r(l), o.d(l, { default: () => re });
      var n = o(53536),
        t = o(62378),
        r = o(84575),
        a = o(65043),
        i = o(79456),
        s = o(12110),
        d = o(49633),
        c = o(19252),
        u = o(29013),
        h = o(90310),
        p = o(40360),
        v = o(36631),
        x = o(22590),
        g = o(59229),
        m = o(75618),
        j = o(7805),
        A = o(70074),
        b = o(29070),
        f = o(83858),
        y = o(71806),
        P = o(74600),
        S = o(77739),
        w = o(73460),
        C = o(71716),
        D = o(79650),
        k = o(73705),
        F = o(39243),
        _ = o(77804),
        L = o(69600),
        E = o(96446),
        T = o(94814),
        M = o(67784),
        R = o(45376),
        I = o(51787),
        O = o(73329),
        z = o(40846),
        B = o(70579);
      function N(e) {
        let {
          onFilters: l,
          isSearchAvailable: o,
          dateFilter: n,
          setSelectedLabModel: t,
          setSelectedPartner: r,
          filterData: s,
        } = e;
        const d = (0, z.f)(),
          c = (0, i.wA)(),
          { date: u, setDate: h } = n,
          {
            setSearch: p,
            setDateValueDownload: v,
            setLabModel: x,
            dateValueDownload: g,
            sortTab: m,
            setPartner: j,
          } = s,
          { labModelList: A, partnersList: b } = (0, i.d4)((e) => ({
            labModelList: e.labModel.labModel,
            partnersList: e.partner.partner,
          })),
          [f, y] = (0, a.useState)(''),
          [S, w] = (0, a.useState)(''),
          C = (e) => {
            y(e.target.value);
          },
          D = (e) => {
            w(e.target.value);
          },
          k = (0, a.useCallback)(
            (e) => {
              l('name', e.target.value), p(e.target.value);
            },
            [l, p]
          ),
          L = [
            { label: 'All', value: '' },
            ...((null === A || void 0 === A ? void 0 : A.labModels) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          N = [
            { label: 'All', value: '' },
            ...((null === b || void 0 === b ? void 0 : b.partners) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ];
        (0, a.useEffect)(() => {
          const e = { page: 1, search: f, limit: 10, school: '', dispatch: c };
          c((0, O.mf)(e));
        }, [c, f]),
          (0, a.useEffect)(() => {
            if ('subpartner' === m) {
              const e = { page: 1, search: S, dispatch: c };
              c((0, F.g9)(e));
            }
          }, [c, S, m]);
        return (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsxs)(P.A, {
              direction: 'row',
              spacing: 2,
              px: 2,
              py: 2,
              children: [
                o &&
                  (0, B.jsx)(M.A, {
                    fullWidth: !0,
                    size: 'small',
                    className: 'small-select',
                    onChange: k,
                    placeholder: 'Search School',
                    InputProps: {
                      startAdornment: (0, B.jsx)(I.A, {
                        position: 'start',
                        children: (0, B.jsx)(_.A, {
                          icon: 'eva:search-fill',
                          sx: { color: 'text.disabled' },
                        }),
                      }),
                    },
                  }),
                (0, B.jsx)(R.A, {
                  id: 'country-select-demo',
                  options: L,
                  autoHighlight: !0,
                  size: 'small',
                  sx: { width: '40%' },
                  className: 'small-select',
                  getOptionLabel: (e) => e.label,
                  onChange: (e, l) => {
                    t(l || ''), x((null === l || void 0 === l ? void 0 : l.value) || '');
                  },
                  renderOption: (e, l) =>
                    (0, B.jsx)(E.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: l.label,
                    }),
                  renderInput: (e) =>
                    (0, B.jsx)(M.A, {
                      ...e,
                      label: 'Lab Model',
                      onChange: C,
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
                'subpartner' === m &&
                  (0, B.jsx)(R.A, {
                    id: 'country-select-demo',
                    options: N,
                    autoHighlight: !0,
                    size: 'small',
                    sx: { width: '40%' },
                    className: 'small-select',
                    getOptionLabel: (e) => e.label,
                    onChange: (e, l) => {
                      r(l || ''), j((null === l || void 0 === l ? void 0 : l.value) || '');
                    },
                    renderOption: (e, l) =>
                      (0, B.jsx)(E.A, {
                        component: 'li',
                        sx: { '& > img': { mr: 2, flexShrink: 0 } },
                        ...e,
                        children: l.label,
                      }),
                    renderInput: (e) =>
                      (0, B.jsx)(M.A, {
                        ...e,
                        label: 'Partner',
                        onChange: D,
                        inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                      }),
                  }),
                (0, B.jsxs)(P.A, {
                  direction: 'row',
                  justifyContent: 'end',
                  spacing: 2,
                  children: [
                    (0, B.jsx)(M.A, {
                      name: 'date',
                      label: 'From Date',
                      size: 'small',
                      type: 'date',
                      variant: 'filled',
                      InputLabelProps: { shrink: !0 },
                      onChange: (e) => {
                        return (
                          (l = e.target.value), h({ ...u, from: l }), void v({ ...g, from: l })
                        );
                        var l;
                      },
                    }),
                    (0, B.jsx)(M.A, {
                      name: 'date',
                      label: 'To Date',
                      size: 'small',
                      type: 'date',
                      variant: 'filled',
                      InputLabelProps: { shrink: !0 },
                      onChange: (e) => {
                        return (l = e.target.value), h({ ...u, to: l }), void v({ ...g, to: l });
                        var l;
                      },
                    }),
                  ],
                }),
              ],
            }),
            (0, B.jsxs)(z.A, {
              open: d.open,
              onClose: d.onClose,
              arrow: 'right-top',
              sx: { width: 140 },
              children: [
                (0, B.jsxs)(T.A, {
                  onClick: () => {
                    d.onClose();
                  },
                  children: [(0, B.jsx)(_.A, { icon: 'solar:printer-minimalistic-bold' }), 'Print'],
                }),
                (0, B.jsxs)(T.A, {
                  onClick: () => {
                    d.onClose();
                  },
                  children: [(0, B.jsx)(_.A, { icon: 'solar:import-bold' }), 'Import'],
                }),
                (0, B.jsxs)(T.A, {
                  onClick: () => {
                    d.onClose();
                  },
                  children: [(0, B.jsx)(_.A, { icon: 'solar:export-bold' }), 'Export'],
                }),
              ],
            }),
          ],
        });
      }
      var W = o(26240),
        U = o(74802),
        V = o(30344),
        K = o(94496),
        $ = o(83462),
        H = o(4219),
        q = o(35316),
        X = o(77105);
      function G(e) {
        var l, o, n, t, r, a, i, s, d, c, u, h, p, v, x, g, m, j;
        let { open: A, setOpen: b, isUpdate: f, setPartnerSchoolId: y } = e;
        const S = (0, W.A)(),
          w = (0, V.A)(S.breakpoints.down('md')),
          D = () => {
            b(!1), y({});
          },
          k = (0, B.jsxs)(P.A, {
            spacing: 1,
            sx: { px: 1, py: 2 },
            children: [
              (0, B.jsx)(K.A, {
                variant: 'subtitle2',
                sx: { color: '#00A76F' },
                children: 'Partnered School Details',
              }),
              (0, B.jsx)(K.A, {
                variant: 'subtitle1',
                children: null === f || void 0 === f ? void 0 : f.name,
              }),
              (0, B.jsx)(K.A, {
                variant: 'caption',
                color: 'gray',
                children: null === f || void 0 === f ? void 0 : f.partner_code,
              }),
              (0, B.jsxs)(P.A, {
                sx: { flexDirection: 'row', justifyContent: 'space-between' },
                children: [
                  (0, B.jsx)(K.A, { color: 'gray', variant: 'body2', children: 'Phone' }),
                  (0, B.jsx)(K.A, {
                    variant: 'body2',
                    children: null === f || void 0 === f ? void 0 : f.phone,
                  }),
                ],
              }),
              (0, B.jsxs)(P.A, {
                sx: { flexDirection: 'row', justifyContent: 'space-between' },
                children: [
                  (0, B.jsx)(K.A, { color: 'gray', variant: 'body2', children: 'Email' }),
                  (0, B.jsx)(K.A, {
                    variant: 'body2',
                    children: null === f || void 0 === f ? void 0 : f.email,
                  }),
                ],
              }),
              (0, B.jsxs)(P.A, {
                children: [
                  (0, B.jsx)(K.A, {
                    color: 'gray',
                    variant: 'body2',
                    sx: { mb: 1 },
                    children: 'School Address :',
                  }),
                  (0, B.jsxs)('div', {
                    style: { marginLeft: '15px' },
                    children: [
                      (0, B.jsx)(K.A, {
                        variant: 'subtitle2',
                        children:
                          null === f || void 0 === f || null === (l = f.address) || void 0 === l
                            ? void 0
                            : l.address_line1,
                      }),
                      (0, B.jsx)(K.A, {
                        variant: 'subtitle2',
                        children:
                          null === f || void 0 === f || null === (o = f.address) || void 0 === o
                            ? void 0
                            : o.address_line2,
                      }),
                      (0, B.jsx)(K.A, {
                        variant: 'subtitle2',
                        children:
                          null === f || void 0 === f || null === (n = f.address) || void 0 === n
                            ? void 0
                            : n.pincode,
                      }),
                      (0, B.jsxs)(K.A, {
                        variant: 'subtitle2',
                        children: [
                          null !== f &&
                          void 0 !== f &&
                          null !== (t = f.address) &&
                          void 0 !== t &&
                          null !== (r = t.district) &&
                          void 0 !== r &&
                          r._id
                            ? null === f ||
                              void 0 === f ||
                              null === (a = f.address) ||
                              void 0 === a ||
                              null === (i = a.district) ||
                              void 0 === i
                              ? void 0
                              : i.name
                            : null === f || void 0 === f || null === (s = f.address) || void 0 === s
                              ? void 0
                              : s.other_district,
                          ',',
                          ' ',
                          null !== f &&
                          void 0 !== f &&
                          null !== (d = f.address) &&
                          void 0 !== d &&
                          null !== (c = d.state) &&
                          void 0 !== c &&
                          c._id
                            ? null === f ||
                              void 0 === f ||
                              null === (u = f.address) ||
                              void 0 === u ||
                              null === (h = u.state) ||
                              void 0 === h
                              ? void 0
                              : h.name
                            : null === f || void 0 === f || null === (p = f.address) || void 0 === p
                              ? void 0
                              : p.other_state,
                        ],
                      }),
                      (0, B.jsx)(K.A, {
                        variant: 'subtitle2',
                        children:
                          null !== f &&
                          void 0 !== f &&
                          null !== (v = f.address) &&
                          void 0 !== v &&
                          null !== (x = v.country) &&
                          void 0 !== x &&
                          x._id
                            ? null === f ||
                              void 0 === f ||
                              null === (g = f.address) ||
                              void 0 === g ||
                              null === (m = g.country) ||
                              void 0 === m
                              ? void 0
                              : m.name
                            : null === f || void 0 === f || null === (j = f.address) || void 0 === j
                              ? void 0
                              : j.other_country,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          });
        return (0, B.jsx)('div', {
          children: (0, B.jsxs)($.A, {
            fullScreen: w,
            open: A,
            onClose: D,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, B.jsx)(H.A, {
                id: 'responsive-dialog-title',
                sx: { paddingTop: 0 },
                children: (0, B.jsx)(C.A, {
                  edge: 'end',
                  color: 'inherit',
                  onClick: D,
                  'aria-label': 'close',
                  sx: { position: 'absolute', top: 5, right: 15, color: 'gray' },
                  children: (0, B.jsx)(U.A, {}),
                }),
              }),
              (0, B.jsx)(q.A, {
                sx: { minWidth: '350px', padding: 2 },
                children: (0, B.jsx)(X.Ay, { children: k }),
              }),
            ],
          }),
        });
      }
      var J = o(68738),
        Q = o(39652),
        Y = o(26353),
        Z = o(47260),
        ee = o(97334),
        le = o(16236);
      function oe(e) {
        var l;
        let {
          row: o,
          loading: n,
          colSpan: t,
          handleEditClick: r,
          page: a,
          rowsPerPage: i,
          index: s,
          tab: d,
        } = e;
        const { createdAt: c, name: u, email: h, phone: p, partner: v, lab_model: x } = o;
        return (0, B.jsx)(B.Fragment, {
          children: n
            ? (0, B.jsx)(J.A, {
                children: (0, B.jsx)(Q.A, {
                  colSpan: t + 1,
                  align: 'center',
                  children: (0, B.jsx)(ee.A, { size: '16px' }),
                }),
              })
            : (0, B.jsxs)(J.A, {
                children: [
                  (0, B.jsx)(Q.A, {
                    children: (0, B.jsx)(K.A, {
                      sx: { textTransform: 'capitalize', marginLeft: '5px' },
                      variant: 'caption',
                      children: (a - 1) * i + s + 1,
                    }),
                  }),
                  (0, B.jsx)(Q.A, {
                    children: (0, B.jsx)(Y.A, {
                      primary: (0, k.ts)(c),
                      secondary: (0, k.qi)(c),
                      primaryTypographyProps: { typography: 'body2', noWrap: !0 },
                      secondaryTypographyProps: {
                        mt: 0.5,
                        component: 'span',
                        typography: 'caption',
                      },
                    }),
                  }),
                  (0, B.jsx)(Q.A, {
                    children: (0, B.jsx)(Y.A, {
                      primary: u,
                      primaryTypographyProps: { typography: 'body2', noWrap: !0 },
                      secondaryTypographyProps: {
                        mt: 0.5,
                        component: 'span',
                        typography: 'caption',
                      },
                    }),
                  }),
                  (0, B.jsx)(Q.A, {
                    children: (0, B.jsxs)(P.A, {
                      direction: 'column',
                      spacing: 0.5,
                      children: [
                        (0, B.jsx)(K.A, { sx: { color: 'black' }, children: h }),
                        (0, B.jsx)(K.A, { children: p }),
                      ],
                    }),
                  }),
                  (0, B.jsx)(Q.A, {
                    children: x
                      ? (0, B.jsx)(K.A, { children: null === x || void 0 === x ? void 0 : x.title })
                      : (0, B.jsx)(K.A, { children: '---' }),
                  }),
                  'subpartner' === d &&
                    (0, B.jsx)(Q.A, {
                      align: 'left',
                      children: (0, B.jsxs)(P.A, {
                        direction: 'column',
                        spacing: 0.5,
                        children: [
                          (0, B.jsx)(K.A, {
                            children: null === v || void 0 === v ? void 0 : v.name,
                          }),
                          (0, B.jsx)(K.A, {
                            variant: 'caption',
                            children:
                              null === v ||
                              void 0 === v ||
                              null === (l = v.partner_type) ||
                              void 0 === l
                                ? void 0
                                : l.title,
                          }),
                          ' ',
                        ],
                      }),
                    }),
                  (0, B.jsx)(Q.A, {
                    align: 'left',
                    children: (0, B.jsx)(le.A, {
                      variant: 'soft',
                      sx: {
                        backgroundColor: '#EAF4FF',
                        color: 'blue',
                        textTransform: 'none',
                        p: 1,
                        cursor: 'pointer',
                      },
                      children: (0, B.jsx)(Z.A, { onClick: () => r(o), sx: { fontSize: '17px' } }),
                    }),
                  }),
                ],
              }),
        });
      }
      function ne(e) {
        var l, o;
        let { filterData: n } = e;
        const t = (0, i.wA)(),
          r = (0, j.K2)({ defaultOrderBy: 'createdAt' }),
          s = (0, g.C)(),
          {
            loading: c,
            subPartnerList: u,
            partnerProfile: h,
          } = (0, i.d4)((e) => {
            var l;
            return {
              loading: e.partner.loading,
              partnerSchool: e.partner.partnerSchool,
              subPartnerList: e.partner.subPartnerSchool,
              ExcelData: e.excel.ExcelData,
              partnerProfile:
                null === (l = e.partner.profile) || void 0 === l ? void 0 : l.findPartner,
            };
          }),
          p = 'partnerSchool',
          v = sessionStorage.getItem(`rowsPerPage_${p}`),
          [x, m] = (0, a.useState)(),
          [b, f] = (0, a.useState)({ from: '', to: '' }),
          [E, T] = (0, a.useState)(!1),
          [M, R] = (0, a.useState)({}),
          [I, O] = (0, a.useState)(''),
          [z, W] = (0, a.useState)(''),
          [U, V] = (0, a.useState)([]),
          K = null === u || void 0 === u ? void 0 : u.total,
          $ = [
            { id: '', label: 'No.' },
            { id: 'date', label: 'Date' },
            { id: 'name', label: 'Name' },
            { id: 'contact', label: 'Contact' },
            { id: 'labmodel', label: 'Lab Model' },
            { id: 'partner', label: 'Partner' },
            { id: '', label: '' },
          ],
          H = (e) => {
            e && R(e), T(!0);
          };
        (0, a.useEffect)(() => {
          const e = {
            page: r.page + 1,
            search: x || '',
            date: b,
            limit: v || r.rowsPerPage,
            partner: null === z || void 0 === z ? void 0 : z.value,
            lab_model: null === I || void 0 === I ? void 0 : I.value,
            dispatch: t,
          };
          t((0, F.Ek)(e));
        }, [
          t,
          x,
          b,
          I,
          r.page,
          r.rowsPerPage,
          v,
          null === h || void 0 === h ? void 0 : h.type,
          null === z || void 0 === z ? void 0 : z.value,
        ]),
          (0, a.useEffect)(() => {
            V((null === u || void 0 === u ? void 0 : u.schools) || []);
          }, [u]);
        const q = (0, k.dS)(b.from, b.to),
          X = (null !== U && void 0 !== U && U.length, !(null !== U && void 0 !== U && U.length));
        return (0, B.jsxs)(B.Fragment, {
          children: [
            E && (0, B.jsx)(G, { isUpdate: M, setPartnerSchoolId: R, setOpen: T, open: E }),
            (0, B.jsx)(N, {
              isSearchAvailable: !0,
              setSelectedLabModel: O,
              setSelectedPartner: W,
              onFilters: (e, l) => m(l),
              dateError: q,
              dateFilter: { date: b, setDate: f },
              filterData: n,
            }),
            (0, B.jsxs)(D.A, {
              sx: { position: 'relative', overflow: 'unset' },
              children: [
                (0, B.jsx)(j.Uv, {
                  dense: r.dense,
                  numSelected: null === (l = r.selected) || void 0 === l ? void 0 : l.length,
                  rowCount: null === U || void 0 === U ? void 0 : U.length,
                  onSelectAllRows: (e) => {
                    r.onSelectAllRows(
                      e,
                      U.map((e) => e.id)
                    );
                  },
                  action: (0, B.jsxs)(P.A, {
                    direction: 'row',
                    children: [
                      (0, B.jsx)(S.A, {
                        title: 'Sent',
                        children: (0, B.jsx)(C.A, {
                          color: 'primary',
                          children: (0, B.jsx)(_.A, { icon: 'iconamoon:send-fill' }),
                        }),
                      }),
                      (0, B.jsx)(S.A, {
                        title: 'Download',
                        children: (0, B.jsx)(C.A, {
                          color: 'primary',
                          children: (0, B.jsx)(_.A, { icon: 'eva:download-outline' }),
                        }),
                      }),
                      (0, B.jsx)(S.A, {
                        title: 'Print',
                        children: (0, B.jsx)(C.A, {
                          color: 'primary',
                          children: (0, B.jsx)(_.A, { icon: 'solar:printer-minimalistic-bold' }),
                        }),
                      }),
                      (0, B.jsx)(S.A, {
                        title: 'Delete',
                        children: (0, B.jsx)(C.A, {
                          color: 'primary',
                          onClick: s.onTrue,
                          children: (0, B.jsx)(_.A, { icon: 'solar:trash-bin-trash-bold' }),
                        }),
                      }),
                    ],
                  }),
                }),
                (0, B.jsx)(L.A, {
                  children: (0, B.jsxs)(y.A, {
                    size: r.dense ? 'small' : 'medium',
                    sx: { minWidth: 800 },
                    children: [
                      (0, B.jsx)(j.er, {
                        order: r.order,
                        orderBy: r.orderBy,
                        headLabel: $,
                        rowCount: null === U || void 0 === U ? void 0 : U.length,
                        numSelected: null === (o = r.selected) || void 0 === o ? void 0 : o.length,
                        onSort: r.onSort,
                      }),
                      (0, B.jsx)(w.A, {
                        children: (U || []).map((e, l) =>
                          (0, B.jsx)(
                            oe,
                            {
                              page: r.page + 1,
                              rowsPerPage: v || r.rowsPerPage || 5,
                              index: l,
                              handleEditClick: H,
                              row: e,
                              loading: c,
                              colSpan: null === $ || void 0 === $ ? void 0 : $.length,
                              tab: null === n || void 0 === n ? void 0 : n.sortTab,
                            },
                            e.id
                          )
                        ),
                      }),
                      (0, B.jsx)(j.dO, {
                        height: '500px',
                        emptyRows: (0, j.xl)(
                          r.page,
                          r.rowsPerPage,
                          null === U || void 0 === U ? void 0 : U.length
                        ),
                      }),
                      (0, B.jsx)(j.Sm, { notFound: X }),
                    ],
                  }),
                }),
              ],
            }),
            (0, B.jsx)(j.We, {
              count: K || 0,
              page: r.page,
              rowsPerPage: v || r.rowsPerPage,
              onPageChange: r.onChangePage,
              onRowsPerPageChange: r.onChangeRowsPerPage,
              dense: r.dense,
              onChangeDense: r.onChangeDense,
              identifier: p,
            }),
            (0, B.jsx)(A.T, {
              open: s.value,
              onClose: s.onFalse,
              title: 'Delete',
              content: (0, B.jsxs)(B.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, B.jsxs)('strong', { children: [' ', r.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, B.jsx)(d.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  s.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      function te(e) {
        var l, o;
        let { filterData: n } = e;
        const t = (0, i.wA)(),
          r = (0, j.K2)({ defaultOrderBy: 'createdAt' }),
          s = (0, g.C)(),
          {
            loading: c,
            partnerSchool: u,
            partnerProfile: h,
          } = (0, i.d4)((e) => {
            var l;
            return {
              loading: e.partner.loading,
              partnerSchool: e.partner.partnerSchool,
              partnerProfile:
                null === (l = e.partner.profile) || void 0 === l ? void 0 : l.findPartner,
            };
          }),
          p = 'partnerSchool',
          v = sessionStorage.getItem(`rowsPerPage_${p}`),
          [x, m] = (0, a.useState)(),
          [b, f] = (0, a.useState)({ from: '', to: '' }),
          [E, T] = (0, a.useState)(!1),
          [M, R] = (0, a.useState)({}),
          [I, O] = (0, a.useState)(''),
          [z, W] = (0, a.useState)([]),
          U = null === u || void 0 === u ? void 0 : u.total,
          V = [
            { id: '', label: 'No.' },
            { id: 'date', label: 'Date' },
            { id: 'name', label: 'Name' },
            { id: 'contact', label: 'Contact' },
            { id: 'labmodel', label: 'Lab Model' },
            { id: '', label: '' },
          ],
          K = (e) => {
            e && R(e), T(!0);
          };
        (0, a.useEffect)(() => {
          const e = {
            page: r.page + 1,
            search: x || '',
            date: b,
            limit: v || r.rowsPerPage,
            partner: '',
            lab_model: null === I || void 0 === I ? void 0 : I.value,
            dispatch: t,
          };
          t((0, F.Cw)(e));
        }, [t, x, b, I, r.page, r.rowsPerPage, v, null === h || void 0 === h ? void 0 : h.type]),
          (0, a.useEffect)(() => {
            W((null === u || void 0 === u ? void 0 : u.schools) || []);
          }, [u]);
        const $ = (0, k.dS)(b.from, b.to),
          H = (null !== z && void 0 !== z && z.length, !(null !== z && void 0 !== z && z.length));
        return (0, B.jsxs)(B.Fragment, {
          children: [
            E && (0, B.jsx)(G, { isUpdate: M, setPartnerSchoolId: R, setOpen: T, open: E }),
            (0, B.jsx)(N, {
              isSearchAvailable: !0,
              setSelectedLabModel: O,
              onFilters: (e, l) => m(l),
              dateError: $,
              dateFilter: { date: b, setDate: f },
              filterData: n,
            }),
            (0, B.jsxs)(D.A, {
              sx: { position: 'relative', overflow: 'unset' },
              children: [
                (0, B.jsx)(j.Uv, {
                  dense: r.dense,
                  numSelected: null === (l = r.selected) || void 0 === l ? void 0 : l.length,
                  rowCount: null === z || void 0 === z ? void 0 : z.length,
                  onSelectAllRows: (e) => {
                    r.onSelectAllRows(
                      e,
                      z.map((e) => e.id)
                    );
                  },
                  action: (0, B.jsxs)(P.A, {
                    direction: 'row',
                    children: [
                      (0, B.jsx)(S.A, {
                        title: 'Sent',
                        children: (0, B.jsx)(C.A, {
                          color: 'primary',
                          children: (0, B.jsx)(_.A, { icon: 'iconamoon:send-fill' }),
                        }),
                      }),
                      (0, B.jsx)(S.A, {
                        title: 'Download',
                        children: (0, B.jsx)(C.A, {
                          color: 'primary',
                          children: (0, B.jsx)(_.A, { icon: 'eva:download-outline' }),
                        }),
                      }),
                      (0, B.jsx)(S.A, {
                        title: 'Print',
                        children: (0, B.jsx)(C.A, {
                          color: 'primary',
                          children: (0, B.jsx)(_.A, { icon: 'solar:printer-minimalistic-bold' }),
                        }),
                      }),
                      (0, B.jsx)(S.A, {
                        title: 'Delete',
                        children: (0, B.jsx)(C.A, {
                          color: 'primary',
                          onClick: s.onTrue,
                          children: (0, B.jsx)(_.A, { icon: 'solar:trash-bin-trash-bold' }),
                        }),
                      }),
                    ],
                  }),
                }),
                (0, B.jsx)(L.A, {
                  children: (0, B.jsxs)(y.A, {
                    size: r.dense ? 'small' : 'medium',
                    sx: { minWidth: 800 },
                    children: [
                      (0, B.jsx)(j.er, {
                        order: r.order,
                        orderBy: r.orderBy,
                        headLabel: V,
                        rowCount: null === z || void 0 === z ? void 0 : z.length,
                        numSelected: null === (o = r.selected) || void 0 === o ? void 0 : o.length,
                        onSort: r.onSort,
                      }),
                      (0, B.jsx)(w.A, {
                        children: (z || []).map((e, l) =>
                          (0, B.jsx)(
                            oe,
                            {
                              page: r.page + 1,
                              rowsPerPage: v || r.rowsPerPage || 5,
                              index: l,
                              handleEditClick: K,
                              row: e,
                              loading: c,
                              colSpan: null === V || void 0 === V ? void 0 : V.length,
                            },
                            e.id
                          )
                        ),
                      }),
                      (0, B.jsx)(j.dO, {
                        height: '500px',
                        emptyRows: (0, j.xl)(
                          r.page,
                          r.rowsPerPage,
                          null === z || void 0 === z ? void 0 : z.length
                        ),
                      }),
                      (0, B.jsx)(j.Sm, { notFound: H }),
                    ],
                  }),
                }),
              ],
            }),
            (0, B.jsx)(j.We, {
              count: U || 0,
              page: r.page,
              rowsPerPage: v || r.rowsPerPage,
              onPageChange: r.onChangePage,
              onRowsPerPageChange: r.onChangeRowsPerPage,
              dense: r.dense,
              onChangeDense: r.onChangeDense,
              identifier: p,
            }),
            (0, B.jsx)(A.T, {
              open: s.value,
              onClose: s.onFalse,
              title: 'Delete',
              content: (0, B.jsxs)(B.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, B.jsxs)('strong', { children: [' ', r.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, B.jsx)(d.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  s.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      function re() {
        var e;
        const l = (0, b.Mp)(),
          o = (0, r.u)(),
          y = (0, j.K2)({ defaultOrderBy: 'createdAt' }),
          P = (0, g.C)(),
          S = (0, i.wA)(),
          { partnerProfile: w, excelData: C } = (0, i.d4)((e) => {
            var l;
            return {
              partnerProfile:
                null === (l = e.partner.profile) || void 0 === l ? void 0 : l.findPartner,
              excelData: e.excel.ExcelData,
            };
          }),
          [D, k] = (0, a.useState)('direct'),
          [F, _] = (0, a.useState)(''),
          [L, E] = (0, a.useState)({ from: '', to: '' }),
          [T, M] = (0, a.useState)(''),
          [R, I] = (0, a.useState)('');
        (0, a.useEffect)(() => {
          if ('affiliate' !== (null === w || void 0 === w ? void 0 : w.type)) {
            const e = {
              module_type: 'school',
              listType: 'direct' === D ? 'DIRECT' : 'SUB_PARTNER',
              date: L,
              partner: R,
              search: F,
              lab_model: T,
              dispatch: S,
            };
            S((0, m.wx)(e));
          }
        }, [L, S, T, null === w || void 0 === w ? void 0 : w.type, F, R, D]);
        const O = (0, n.map)(null === C || void 0 === C ? void 0 : C.schools, (e, l) => {
            var o;
            return {
              ...e,
              sl: l,
              name: e.name,
              partner_code: null === e || void 0 === e ? void 0 : e.partner_code,
              phone: e.phone,
              email: e.email,
              lab_model:
                null === e || void 0 === e || null === (o = e.lab_model) || void 0 === o
                  ? void 0
                  : o.title,
            };
          }),
          z = [];
        'affiliate' !== (null === w || void 0 === w ? void 0 : w.type) &&
          z.push(
            { value: 'direct', label: 'Direct' },
            { value: 'subpartner', label: 'Subpartner' }
          );
        const N = {
          setSearch: _,
          setDateValueDownload: E,
          setLabModel: M,
          setPartner: I,
          dateValueDownload: L,
          sortTab: D,
        };
        return (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsxs)(c.A, {
              maxWidth: !l.themeStretch && 'xl',
              children: [
                (0, B.jsx)(f.A, {
                  heading: 'Partnered Schools',
                  links: [
                    { name: 'Dashboard', href: x.f.dashboard.root },
                    { name: ' Partnered Schools' },
                  ],
                  action: (0, B.jsx)(B.Fragment, {
                    children:
                      'affiliate' !== (null === w || void 0 === w ? void 0 : w.type) &&
                      C &&
                      (null === C || void 0 === C ? void 0 : C.schools) &&
                      (null === C || void 0 === C || null === (e = C.schools) || void 0 === e
                        ? void 0
                        : e.length) > 0 &&
                      (0, B.jsx)(d.A, {
                        sx: {
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                        },
                        children: (0, B.jsxs)(t.CSVLink, {
                          data: O,
                          headers: [
                            { label: 'sl', key: 'sl' },
                            { label: 'Name', key: 'name' },
                            { label: 'partner Code', key: 'partner_code' },
                            { label: 'Phone', key: 'phone' },
                            { label: 'Email', key: 'email' },
                            { label: 'Lab Model', key: 'lab_model' },
                          ],
                          filename: 'School-List.csv',
                          style: {
                            textDecoration: 'none',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                          },
                          children: [
                            (0, B.jsx)(v.A, { sx: { marginRight: '5px' } }),
                            ' Download (',
                            null === C || void 0 === C ? void 0 : C.schools.length,
                            ')',
                          ],
                        }),
                      }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, B.jsxs)(s.A, {
                  children: [
                    'affiliate' !== (null === w || void 0 === w ? void 0 : w.type) &&
                      (0, B.jsx)(u.A, {
                        value: D,
                        onChange: (e, l) => k(l),
                        sx: {
                          px: 2.5,
                          boxShadow: `inset 0 -2px 0 0 ${(0, h.X4)(o.palette.grey[500], 0.08)}`,
                        },
                        children:
                          null === z || void 0 === z
                            ? void 0
                            : z.map((e) =>
                                (0, B.jsx)(
                                  p.A,
                                  { value: e.value, label: e.label, iconPosition: 'end' },
                                  e.value
                                )
                              ),
                      }),
                    'direct' === D
                      ? (0, B.jsx)(te, { filterData: N })
                      : (0, B.jsx)(ne, { filterData: N }),
                  ],
                }),
              ],
            }),
            (0, B.jsx)(A.T, {
              open: P.value,
              onClose: P.onFalse,
              title: 'Delete',
              content: (0, B.jsxs)(B.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, B.jsxs)('strong', { children: [' ', y.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, B.jsx)(d.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  P.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=8087.674f022a.chunk.js.map
