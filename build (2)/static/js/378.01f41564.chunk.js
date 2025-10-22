'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [378],
  {
    90378: (e, t, n) => {
      n.r(t), n.d(t, { default: () => D });
      var i = n(53536),
        r = n(62378),
        l = n(65043),
        s = n(79456),
        a = n(36631),
        o = n(74600),
        d = n(94496),
        c = n(49633),
        p = n(12110),
        x = n(79650),
        h = n(71806),
        g = n(73460),
        u = n(68738),
        y = n(39652),
        j = n(8555),
        A = n(97334),
        v = n(71716),
        m = n(13877),
        f = n(30743),
        T = n(75618),
        b = n(22227),
        k = n(77804),
        C = n(7805),
        P = n(89665),
        S = n(63404),
        w = n(50402),
        _ = n(57443),
        I = n(70579);
      function D() {
        var e, t;
        const n = (0, s.wA)(),
          {
            loading: D,
            partnerTypesList: R,
            ExcelData: E,
          } = (0, s.d4)((e) => ({
            loading: e.partnerType.loading,
            partnerTypesList: e.partnerType.partnerType,
            ExcelData: e.excel.ExcelData,
          })),
          [N, B] = (0, l.useState)({}),
          { role: L } = (0, m.B)();
        console.log(L);
        const [O, z] = (0, l.useState)(!1),
          [F, W] = (0, l.useState)(!1),
          [$, q] = (0, l.useState)('asc'),
          [H, M] = (0, l.useState)(''),
          [U, V] = (0, l.useState)([]),
          [G, J] = (0, l.useState)(''),
          [K, Q] = (0, l.useState)(0),
          [X, Y] = (0, l.useState)(''),
          Z = null === R || void 0 === R ? void 0 : R.total,
          ee = 'partnerType',
          te = sessionStorage.getItem(`rowsPerPage_${ee}`);
        (0, l.useEffect)(() => {
          const e = { page: K + 1, limit: te || X, search: G, dispatch: n };
          n((0, b.sN)(e));
        }, [n, K, X, G, te]);
        const ne = () => {
            W(!1);
          },
          ie = K > 0 ? Math.max(0, (1 + K) * X - Z) : 0,
          re = (e) => {
            e && B(e), z(!0);
          };
        (0, l.useEffect)(() => {
          const e = {
            module_type: 'partner_type',
            sort: '',
            date: '',
            search: G,
            partner: '',
            partner_type: '',
            lab_model: '',
            status: '',
            type: '',
            dispatch: n,
          };
          n((0, T.yC)(e));
        }, [n, G]);
        const le = (0, i.map)(null === E || void 0 === E ? void 0 : E.partnerTypes, (e, t) => ({
          ...e,
          sl: t,
          title: e.title,
          priority: null === e || void 0 === e ? void 0 : e.priority,
          description: e.description,
        }));
        return (0, I.jsxs)(I.Fragment, {
          children: [
            (0, I.jsx)(f.t, { title: 'Partner Type' }),
            O && (0, I.jsx)(_.A, { setOpen: z, open: O, isUpdate: N, setOpenPartnerTypeId: B }),
            (0, I.jsx)(w.A, {
              onConfirmClick: () => {
                const e = {
                  dispatch: n,
                  partnerTypeId: null === N || void 0 === N ? void 0 : N._id,
                  handleCloseDeleteDialog: ne,
                };
                n((0, b.Ez)(e));
              },
              setOpen: W,
              open: F,
              item: [N.title],
              title: 'Partner Type',
            }),
            (0, I.jsxs)(o.A, {
              direction: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 5,
              children: [
                (0, I.jsx)(d.A, {
                  variant: 'h4',
                  gutterBottom: !0,
                  sx: { marginBottom: '0px' },
                  children: 'Partner Type',
                }),
                (0, I.jsx)(c.A, {
                  onClick: () => z(!0),
                  variant: 'contained',
                  startIcon: (0, I.jsx)(k.A, { icon: 'eva:plus-fill' }),
                  type: 'button',
                  children: 'New Partner Type',
                }),
              ],
            }),
            (0, I.jsxs)(p.A, {
              sx: { padding: 3 },
              children: [
                (0, I.jsxs)(o.A, {
                  direction: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  display: 'flex',
                  children: [
                    E &&
                      (null === E || void 0 === E ? void 0 : E.partnerTypes) &&
                      (null === E || void 0 === E || null === (e = E.partnerTypes) || void 0 === e
                        ? void 0
                        : e.length) > 0 &&
                      (0, I.jsx)(c.A, {
                        sx: {
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                        },
                        children: (0, I.jsxs)(r.CSVLink, {
                          data: le,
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
                            (0, I.jsx)(a.A, { sx: { marginRight: '5px' } }),
                            ' Download (',
                            null === E || void 0 === E ? void 0 : E.partnerTypes.length,
                            ')',
                          ],
                        }),
                      }),
                    (0, I.jsx)(S.A, {
                      numSelected: U.length,
                      filterName: G,
                      onFilterName: (e) => {
                        Q(0), J(e.target.value);
                      },
                      heading: {
                        title: 'Partner Type list',
                        subTitle: `Total ${null === R || void 0 === R ? void 0 : R.total} Partner Type`,
                      },
                      children: '',
                    }),
                  ],
                }),
                (0, I.jsx)(x.A, {
                  sx: { minWidth: 800 },
                  children: (0, I.jsxs)(h.A, {
                    children: [
                      D &&
                        (0, I.jsx)(g.A, {
                          children: (0, I.jsx)(u.A, {
                            children: (0, I.jsx)(y.A, {
                              align: 'center',
                              colSpan: 12,
                              sx: { py: 3 },
                              children: (0, I.jsx)(j.A, {
                                sx: { textAlign: 'center' },
                                children: (0, I.jsx)(A.A, { color: 'warning' }),
                              }),
                            }),
                          }),
                        }),
                      (null === R || void 0 === R ? void 0 : R.partnerTypes) <= 0
                        ? (0, I.jsx)(g.A, {
                            children: (0, I.jsx)(u.A, {
                              children: (0, I.jsx)(y.A, {
                                align: 'center',
                                colSpan: 12,
                                sx: { py: 3 },
                                children: (0, I.jsxs)(j.A, {
                                  sx: { textAlign: 'center' },
                                  children: [
                                    (0, I.jsx)(d.A, {
                                      variant: 'h6',
                                      paragraph: !0,
                                      children: 'No Partner Type yet!',
                                    }),
                                    (0, I.jsxs)(d.A, {
                                      variant: 'body2',
                                      children: [
                                        'No results found \xa0',
                                        (0, I.jsx)('br', {}),
                                        ' Try checking for typos or using complete words.',
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                            }),
                          })
                        : (0, I.jsxs)(I.Fragment, {
                            children: [
                              (0, I.jsx)(P.A, {
                                order: $,
                                orderBy: H,
                                headLabel: [
                                  { _id: 'title', label: 'Title', alignRight: !1 },
                                  {
                                    _id: 'head_partner_type',
                                    label: 'Head Partner',
                                    alignRight: !1,
                                  },
                                  { _id: 'priority', label: 'Priority', alignRight: !1 },
                                  { _id: '', label: 'Action', alignRight: !0 },
                                ],
                                rowCount: Z,
                                onRequestSort: (e, t) => {
                                  q(H === t && 'asc' === $ ? 'desc' : 'asc'), M(t);
                                },
                                numSelected: U.length,
                                onSelectAllClick: (e) => {
                                  if (e.target.checked) {
                                    var t;
                                    const e =
                                      null === R ||
                                      void 0 === R ||
                                      null === (t = R.list) ||
                                      void 0 === t
                                        ? void 0
                                        : t.map((e) => e._id);
                                    V(e);
                                  } else V([]);
                                },
                              }),
                              (0, I.jsxs)(g.A, {
                                children: [
                                  null === R ||
                                  void 0 === R ||
                                  null === (t = R.partnerTypes) ||
                                  void 0 === t
                                    ? void 0
                                    : t.map((e, t) => {
                                        const {
                                            _id: n,
                                            title: i,
                                            head_partner_type: r,
                                            priority: l,
                                          } = e,
                                          s = -1 !== U.indexOf(n);
                                        return (0, I.jsxs)(
                                          u.A,
                                          {
                                            hover: !0,
                                            tabIndex: -1,
                                            role: 'checkbox',
                                            selected: s,
                                            children: [
                                              (0, I.jsx)(y.A, {
                                                align: 'left',
                                                children: (0, I.jsx)(o.A, {
                                                  direction: 'row',
                                                  alignItems: 'center',
                                                  spacing: 2,
                                                  sx: { cursor: 'pointer' },
                                                  onClick: () => re(n),
                                                  children: i,
                                                }),
                                              }),
                                              (0, I.jsx)(y.A, {
                                                align: 'left',
                                                children:
                                                  null === r || void 0 === r ? void 0 : r.title,
                                              }),
                                              (0, I.jsx)(y.A, { align: 'left', children: l }),
                                              (0, I.jsx)(y.A, {
                                                align: 'right',
                                                children: (0, I.jsxs)(o.A, {
                                                  direction: 'row',
                                                  alignItems: 'center',
                                                  justifyContent: 'end',
                                                  children: [
                                                    (0, I.jsx)(v.A, {
                                                      size: 'large',
                                                      color: 'inherit',
                                                      onClick: () => re(e),
                                                      children: (0, I.jsx)(k.A, {
                                                        icon: 'eva:edit-fill',
                                                      }),
                                                    }),
                                                    (0, I.jsx)(v.A, {
                                                      size: 'large',
                                                      color: 'error',
                                                      onClick: () =>
                                                        ((e) => {
                                                          B(e), W(!0);
                                                        })(e),
                                                      children: (0, I.jsx)(k.A, {
                                                        icon: 'eva:trash-2-outline',
                                                      }),
                                                    }),
                                                  ],
                                                }),
                                              }),
                                            ],
                                          },
                                          n
                                        );
                                      }),
                                  ie > 0 &&
                                    (0, I.jsx)(u.A, {
                                      style: { height: 53 * ie },
                                      children: (0, I.jsx)(y.A, { colSpan: 6 }),
                                    }),
                                ],
                              }),
                            ],
                          }),
                    ],
                  }),
                }),
                (0, I.jsx)(C.We, {
                  rowsPerPageOptions: [1, 5, 10, 25],
                  count: Z,
                  page: K,
                  onPageChange: (e, t) => {
                    Q(t);
                  },
                  onRowsPerPageChange: (e) => {
                    Q(0), Y(parseInt(e.target.value, 10));
                  },
                  identifier: ee,
                }),
              ],
            }),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=378.01f41564.chunk.js.map
