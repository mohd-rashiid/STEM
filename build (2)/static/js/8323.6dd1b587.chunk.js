'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [8323],
  {
    88323: (e, t, i) => {
      i.r(t), i.d(t, { default: () => F });
      var n = i(86178),
        l = i.n(n),
        r = i(53536),
        s = i(62378),
        a = i(65043),
        o = i(79456),
        d = i(36631),
        c = i(74600),
        p = i(94496),
        h = i(49633),
        u = i(12110),
        x = i(45376),
        g = i(96446),
        y = i(67784),
        v = i(79650),
        A = i(71806),
        j = i(73460),
        m = i(68738),
        f = i(39652),
        b = i(8555),
        P = i(97334),
        T = i(77739),
        w = i(71716),
        C = i(69805),
        _ = i(30743),
        S = i(55),
        k = i(75618),
        D = i(22227),
        I = i(77804),
        R = i(7805),
        E = i(89665),
        L = i(63404),
        O = i(50402),
        N = i(57443),
        z = i(70579);
      const B = [
        { _id: 'created_on', label: 'Date', alignRight: !1 },
        { _id: 'title', label: 'Title', alignRight: !1 },
        { _id: 'head_partner_type', label: 'Head Partner Type', alignRight: !1 },
        { _id: 'country', label: 'Country', alignRight: !1 },
        { _id: 'priority', label: 'Priority', alignRight: !1 },
        { _id: '', label: 'Action', alignRight: !0 },
      ];
      function F() {
        var e, t;
        const i = (0, o.wA)(),
          n = (0, R.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          { isUpdateAllowed: F, isCreateAllowed: U, isDeleteAllowed: Y } = (0, C.J)('PARTNER_TYPE'),
          {
            loading: H,
            partnerTypesList: W,
            ExcelData: $,
            countryList: q,
          } = (0, o.d4)((e) => ({
            loading: e.partnerType.loading,
            partnerTypesList: e.partnerType.partnerType,
            ExcelData: e.excel.ExcelData,
            countryList: e.country.country,
          })),
          [J, K] = (0, a.useState)({}),
          [M, V] = (0, a.useState)(!1),
          [G, Q] = (0, a.useState)(!1),
          [X, Z] = (0, a.useState)('asc'),
          [ee, te] = (0, a.useState)(''),
          [ie, ne] = (0, a.useState)(''),
          [le, re] = (0, a.useState)(''),
          [se, ae] = (0, a.useState)([]),
          [oe, de] = (0, a.useState)(''),
          [ce, pe] = (0, a.useState)(0),
          [he, ue] = (0, a.useState)(''),
          xe = null === W || void 0 === W ? void 0 : W.total,
          ge = 'admin-partnerType',
          ye = sessionStorage.getItem(`rowsPerPage_${ge}`);
        (0, a.useEffect)(() => {
          const e = {
            page: ce + 1,
            limit: ye || n.rowsPerPage,
            search: oe,
            country: null === ie || void 0 === ie ? void 0 : ie.value,
            dispatch: i,
          };
          i((0, D.sN)(e));
        }, [
          i,
          ce,
          he,
          oe,
          ye,
          null === ie || void 0 === ie ? void 0 : ie.value,
          n.rowsPerPaget,
          n.rowsPerPage,
        ]);
        const ve = () => {
            Q(!1);
          },
          Ae = ce > 0 ? Math.max(0, (1 + ce) * he - xe) : 0,
          je = (e) => {
            e && K(e), V(!0);
          };
        (0, a.useEffect)(() => {
          const e = {
            module_type: 'partner_type',
            sort: '',
            date: '',
            search: oe,
            partner: '',
            partner_type: '',
            lab_model: '',
            status: '',
            type: '',
            dispatch: i,
          };
          i((0, k.yC)(e));
        }, [i, oe]);
        const me = (0, r.map)(null === $ || void 0 === $ ? void 0 : $.partnerTypes, (e, t) => ({
            ...e,
            sl: t,
            title: e.title,
            priority: null === e || void 0 === e ? void 0 : e.priority,
            description: e.description,
          })),
          fe = [
            { label: 'All', value: '' },
            ...((null === q || void 0 === q ? void 0 : q.countries) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          be = (e) => {
            re(e);
          };
        return (
          (0, a.useEffect)(() => {
            const e = { page: '', limit: '', search: le, dispatch: i };
            i((0, S.Up)(e));
          }, [le, i]),
          (0, z.jsxs)(z.Fragment, {
            children: [
              (0, z.jsx)(_.t, { title: 'Partner Type' }),
              M &&
                (0, z.jsx)(N.A, {
                  setOpen: V,
                  open: M,
                  isUpdate: J,
                  setOpenPartnerTypeId: K,
                  identifier: ge,
                }),
              (0, z.jsx)(O.A, {
                onConfirmClick: () => {
                  const e = {
                    dispatch: i,
                    partnerTypeId: null === J || void 0 === J ? void 0 : J._id,
                    handleCloseDeleteDialog: ve,
                  };
                  i((0, D.Ez)(e));
                },
                setOpen: Q,
                open: G,
                item: [J.title],
                title: 'Partner Type',
              }),
              (0, z.jsxs)(c.A, {
                direction: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: 5,
                children: [
                  (0, z.jsx)(p.A, {
                    variant: 'h4',
                    gutterBottom: !0,
                    sx: { marginBottom: '0px' },
                    children: 'Partner Type',
                  }),
                  (0, z.jsxs)(c.A, {
                    flexDirection: 'row',
                    alignItems: 'center',
                    spacing: 2,
                    children: [
                      $ &&
                        (null === $ || void 0 === $ ? void 0 : $.partnerTypes) &&
                        (null === $ || void 0 === $ || null === (e = $.partnerTypes) || void 0 === e
                          ? void 0
                          : e.length) > 0 &&
                        (0, z.jsx)(h.A, {
                          sx: {
                            borderRadius: '8px',
                            padding: '6px 16px',
                            fontSize: '14px',
                            backgroundColor: '#fda92d',
                            ':hover': { backgroundColor: '#B66816' },
                          },
                          children: (0, z.jsxs)(s.CSVLink, {
                            data: me,
                            headers: [
                              { label: 'sl', key: 'sl' },
                              { label: 'Title', key: 'title' },
                              { label: 'Priority ', key: 'priority' },
                              { label: 'Description', key: 'description' },
                            ],
                            filename: 'PartnerType-List.csv',
                            style: {
                              textDecoration: 'none',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                            },
                            children: [
                              (0, z.jsx)(d.A, { sx: { marginRight: '5px' } }),
                              ' Download (',
                              null === $ || void 0 === $ ? void 0 : $.partnerTypes.length,
                              ')',
                            ],
                          }),
                        }),
                      U &&
                        (0, z.jsx)(h.A, {
                          onClick: () => V(!0),
                          variant: 'contained',
                          startIcon: (0, z.jsx)(I.A, { icon: 'eva:plus-fill' }),
                          type: 'button',
                          children: 'New Partner Type',
                        }),
                    ],
                  }),
                ],
              }),
              (0, z.jsxs)(u.A, {
                sx: { padding: 3 },
                children: [
                  (0, z.jsxs)(c.A, {
                    direction: 'row',
                    alignItems: 'center',
                    children: [
                      (0, z.jsx)(L.A, {
                        numSelected: se.length,
                        filterName: oe,
                        onFilterName: (e) => {
                          pe(0), de(e.target.value);
                        },
                        heading: {
                          title: 'Partner Type list',
                          subTitle: `Total ${null === W || void 0 === W ? void 0 : W.total} Partner Type`,
                        },
                        children: '',
                      }),
                      (0, z.jsx)(x.A, {
                        id: 'country-select-demo',
                        sx: { width: '30%', mb: 4.5 },
                        options: fe,
                        autoHighlight: !0,
                        size: 'small',
                        getOptionLabel: (e) => e.label,
                        onChange: (e, t) => (ne(t || ''), void pe(0)),
                        renderOption: (e, t) =>
                          (0, z.jsx)(g.A, {
                            component: 'li',
                            sx: { '& > img': { mr: 2, flexShrink: 0 } },
                            ...e,
                            children: t.label,
                          }),
                        renderInput: (e) =>
                          (0, z.jsx)(y.A, {
                            ...e,
                            label: 'Country',
                            onChange: be,
                            inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                          }),
                      }),
                    ],
                  }),
                  (0, z.jsx)(v.A, {
                    sx: { minWidth: 800 },
                    children: (0, z.jsxs)(A.A, {
                      children: [
                        H &&
                          (0, z.jsx)(j.A, {
                            children: (0, z.jsx)(m.A, {
                              children: (0, z.jsx)(f.A, {
                                align: 'center',
                                colSpan: 12,
                                sx: { py: 3 },
                                children: (0, z.jsx)(b.A, {
                                  sx: { textAlign: 'center' },
                                  children: (0, z.jsx)(P.A, { color: 'warning' }),
                                }),
                              }),
                            }),
                          }),
                        (null === W || void 0 === W ? void 0 : W.partnerTypes) <= 0
                          ? (0, z.jsx)(j.A, {
                              children: (0, z.jsx)(m.A, {
                                children: (0, z.jsx)(f.A, {
                                  align: 'center',
                                  colSpan: 12,
                                  sx: { py: 3 },
                                  children: (0, z.jsxs)(b.A, {
                                    sx: { textAlign: 'center' },
                                    children: [
                                      (0, z.jsx)(p.A, {
                                        variant: 'h6',
                                        paragraph: !0,
                                        children: 'No Partner Type yet!',
                                      }),
                                      (0, z.jsxs)(p.A, {
                                        variant: 'body2',
                                        children: [
                                          'No results found \xa0',
                                          (0, z.jsx)('br', {}),
                                          ' Try checking for typos or using complete words.',
                                        ],
                                      }),
                                    ],
                                  }),
                                }),
                              }),
                            })
                          : (0, z.jsxs)(z.Fragment, {
                              children: [
                                (0, z.jsx)(E.A, {
                                  order: X,
                                  orderBy: ee,
                                  headLabel: B,
                                  rowCount: xe,
                                  onRequestSort: (e, t) => {
                                    Z(ee === t && 'asc' === X ? 'desc' : 'asc'), te(t);
                                  },
                                  numSelected: se.length,
                                  onSelectAllClick: (e) => {
                                    if (e.target.checked) {
                                      var t;
                                      const e =
                                        null === W ||
                                        void 0 === W ||
                                        null === (t = W.list) ||
                                        void 0 === t
                                          ? void 0
                                          : t.map((e) => e._id);
                                      ae(e);
                                    } else ae([]);
                                  },
                                }),
                                (0, z.jsxs)(j.A, {
                                  children: [
                                    null === W ||
                                    void 0 === W ||
                                    null === (t = W.partnerTypes) ||
                                    void 0 === t
                                      ? void 0
                                      : t.map((e, t) => {
                                          const {
                                              _id: i,
                                              title: n,
                                              head_partner_type: r,
                                              priority: s,
                                              country: a,
                                              createdAt: o,
                                            } = e,
                                            d = -1 !== se.indexOf(i);
                                          return (0, z.jsxs)(
                                            m.A,
                                            {
                                              hover: !0,
                                              tabIndex: -1,
                                              role: 'checkbox',
                                              selected: d,
                                              children: [
                                                (0, z.jsx)(f.A, {
                                                  align: 'left',
                                                  children: l()(o).format('ll'),
                                                }),
                                                (0, z.jsx)(f.A, {
                                                  align: 'left',
                                                  children: (0, z.jsx)(c.A, {
                                                    direction: 'row',
                                                    alignItems: 'center',
                                                    spacing: 2,
                                                    sx: { cursor: 'pointer' },
                                                    onClick: () => je(i),
                                                    children: n,
                                                  }),
                                                }),
                                                (0, z.jsx)(f.A, {
                                                  align: 'left',
                                                  children:
                                                    (null === r || void 0 === r
                                                      ? void 0
                                                      : r.title) || '---',
                                                }),
                                                (0, z.jsx)(f.A, {
                                                  align: 'left',
                                                  children:
                                                    null === a || void 0 === a ? void 0 : a.name,
                                                }),
                                                (0, z.jsx)(f.A, { align: 'left', children: s }),
                                                (0, z.jsx)(f.A, {
                                                  align: 'right',
                                                  children: (0, z.jsxs)(c.A, {
                                                    direction: 'row',
                                                    alignItems: 'center',
                                                    justifyContent: 'end',
                                                    children: [
                                                      (0, z.jsx)(T.A, {
                                                        title: F
                                                          ? 'Edit Details'
                                                          : "You don't have permission",
                                                        children: (0, z.jsx)('span', {
                                                          children: (0, z.jsx)(w.A, {
                                                            disabled: !F,
                                                            size: 'large',
                                                            color: 'inherit',
                                                            onClick: () => je(e),
                                                            children: (0, z.jsx)(I.A, {
                                                              icon: 'eva:edit-fill',
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                      (0, z.jsx)(T.A, {
                                                        title: Y
                                                          ? 'Delete'
                                                          : "You don't have permission",
                                                        children: (0, z.jsx)('span', {
                                                          children: (0, z.jsx)(w.A, {
                                                            disabled: !Y,
                                                            size: 'large',
                                                            color: 'error',
                                                            onClick: () =>
                                                              ((e) => {
                                                                K(e), Q(!0);
                                                              })(e),
                                                            children: (0, z.jsx)(I.A, {
                                                              icon: 'eva:trash-2-outline',
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                    ],
                                                  }),
                                                }),
                                              ],
                                            },
                                            i
                                          );
                                        }),
                                    Ae > 0 &&
                                      (0, z.jsx)(m.A, {
                                        style: { height: 53 * Ae },
                                        children: (0, z.jsx)(f.A, { colSpan: 6 }),
                                      }),
                                  ],
                                }),
                              ],
                            }),
                      ],
                    }),
                  }),
                  (0, z.jsx)(R.We, {
                    rowsPerPageOptions: [1, 5, 10, 25],
                    count: xe,
                    page: ce,
                    onPageChange: (e, t) => {
                      pe(t);
                    },
                    onRowsPerPageChange: (e) => {
                      pe(0), ue(parseInt(e.target.value, 10));
                    },
                    identifier: ge,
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
//# sourceMappingURL=8323.6dd1b587.chunk.js.map
