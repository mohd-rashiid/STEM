'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [5329],
  {
    55329: (e, o, l) => {
      l.r(o), l.d(o, { default: () => M });
      var n = l(84575),
        i = l(79456),
        t = l(65043),
        r = l(12110),
        s = l(71806),
        a = l(74600),
        d = l(49633),
        c = l(77739),
        u = l(19252),
        v = l(73460),
        p = l(71716),
        h = l(79650),
        m = l(36631),
        x = l(29013),
        g = l(90310),
        y = l(40360),
        A = l(68738),
        C = l(39652),
        j = l(8555),
        w = l(97334),
        b = l(67132),
        P = l(22590),
        S = l(59229),
        f = l(53536),
        k = l(62378),
        _ = l(69805),
        D = l(30743),
        I = l(75618),
        R = l(57606),
        T = l(79287),
        E = l(16236),
        F = l(77804),
        L = l(69600),
        U = l(94857),
        B = l(70074),
        N = l(29070),
        O = l(83858),
        V = l(7805),
        W = l(79837),
        z = l(22562),
        H = l(88947),
        K = l(70579);
      function M() {
        var e, o, l, M, Y, $, q, J;
        const { enqueueSnackbar: X } = (0, U.dh)(),
          G = (0, i.wA)(),
          Q = (0, n.u)(),
          Z = (0, N.Mp)(),
          ee = (0, b.rd)(),
          oe = (0, V.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          le = (0, S.C)(),
          [ne, ie] = (0, t.useState)(''),
          [te, re] = (0, t.useState)(''),
          {
            loading: se,
            partnerCommissionList: ae,
            ExcelData: de,
          } = (0, i.d4)((e) => ({
            loading: e.partnerCommission.loading,
            partnerCommissionList: e.partnerCommission.partnerCommission,
            ExcelData: e.excel.ExcelData,
          })),
          ce = 'admin-partnerCommission',
          ue = sessionStorage.getItem(`rowsPerPage_${ce}`),
          {
            isCreateAllowed: ve,
            isDeleteAllowed: pe,
            isUpdateAllowed: he,
          } = (0, _.J)('PARTNER_INCOME'),
          [me, xe] = (0, t.useState)(!1),
          [ge, ye] = (0, t.useState)({}),
          [Ae, Ce] = (0, t.useState)(),
          [je, we] = (0, t.useState)(''),
          [be, Pe] = (0, t.useState)('school'),
          [Se, fe] = (0, t.useState)([]),
          ke = null === ae || void 0 === ae ? void 0 : ae.total,
          _e = [
            { id: '', label: 'No.' },
            { id: 'country', label: 'Country ' },
            { id: 'type', label: 'Type ' },
            { id: 'partner_type', label: 'Partner Type ' },
            { id: 'direct_commission', label: 'Direct Income' },
            { id: 'hierarchy_commission', label: 'Hierarchy Income' },
            { id: 'priority', label: 'Priority ' },
            { id: '', label: '' },
          ];
        (0, t.useEffect)(() => {
          const e = {
            page: oe.page + 1,
            search: Ae || '',
            type: be,
            typeValue: je,
            limit: ue || oe.rowsPerPage,
            partnerType: null === ne || void 0 === ne ? void 0 : ne.value,
            country: null === te || void 0 === te ? void 0 : te.value,
            dispatch: G,
          };
          G((0, R.dY)(e));
        }, [
          G,
          Ae,
          oe.page,
          oe.rowsPerPage,
          null === ne || void 0 === ne ? void 0 : ne.value,
          null === te || void 0 === te ? void 0 : te.value,
          be,
          ue,
          je,
        ]),
          (0, t.useEffect)(() => {
            fe(null === ae || void 0 === ae ? void 0 : ae.partnerCommissions);
          }, [ae]);
        const De = [],
          Ie =
            (null !== Se && void 0 !== Se && Se.length,
            !(null !== Se && void 0 !== Se && Se.length)),
          Re = [
            {
              value: 'school',
              label: 'School lab',
              color: 'info',
              count:
                null === ae || void 0 === ae || null === (e = ae.count) || void 0 === e
                  ? void 0
                  : e.totalSchoolCount,
            },
            {
              value: 'course',
              label: 'Course',
              color: 'success',
              count:
                null === ae || void 0 === ae || null === (o = ae.count) || void 0 === o
                  ? void 0
                  : o.totalCourseCount,
            },
            {
              value: 'product',
              label: 'Kit',
              color: 'error',
              count:
                null === ae || void 0 === ae || null === (l = ae.count) || void 0 === l
                  ? void 0
                  : l.totalProductCount,
            },
            {
              value: 'partnership',
              label: 'Partnership',
              color: 'secondary',
              count:
                null === ae || void 0 === ae || null === (M = ae.count) || void 0 === M
                  ? void 0
                  : M.partnershipCount,
            },
            {
              value: 'other',
              label: 'Other Product',
              color: 'warning',
              count:
                null === ae || void 0 === ae || null === (Y = ae.count) || void 0 === Y
                  ? void 0
                  : Y.otherProductCount,
            },
          ],
          Te = (0, t.useCallback)(
            (e) => {
              const o = null === Se || void 0 === Se ? void 0 : Se.filter((o) => o.id !== e);
              X('Delete success!'),
                fe(o),
                oe.onUpdatePageDeleteRow(null === De || void 0 === De ? void 0 : De.length);
            },
            [null === De || void 0 === De ? void 0 : De.length, X, oe, Se]
          ),
          Ee = (0, t.useCallback)(
            (e) => {
              ee.push(P.f.dashboard.invoice.edit(e));
            },
            [ee]
          ),
          Fe = (0, t.useCallback)(
            (e) => {
              ee.push(P.f.dashboard.invoice.details(e));
            },
            [ee]
          ),
          Le = (e) => {
            e && ye(e), xe(!0);
          };
        (0, t.useEffect)(() => {
          const e = {
            module_type: 'partner_commission',
            search: Ae,
            partner_type: null === ne || void 0 === ne ? void 0 : ne.value,
            saleItemType: be,
            type: je,
            country: null === te || void 0 === te ? void 0 : te.value,
            dispatch: G,
          };
          G((0, I.yC)(e));
        }, [
          G,
          Ae,
          null === te || void 0 === te ? void 0 : te.value,
          null === ne || void 0 === ne ? void 0 : ne.value,
          be,
          je,
        ]);
        const Ue = (0, f.map)(
          null === de || void 0 === de ? void 0 : de.partnerCommissions,
          (e, o) => {
            var l;
            return {
              ...e,
              sl: o,
              direct_commission: e.direct_commission,
              hierarchy_commission: null === e || void 0 === e ? void 0 : e.hierarchy_commission,
              priority: e.priority,
              type: e.type,
              partner_type:
                null === e || void 0 === e || null === (l = e.partner_type) || void 0 === l
                  ? void 0
                  : l.title,
            };
          }
        );
        return (0, K.jsxs)(K.Fragment, {
          children: [
            (0, K.jsx)(D.t, { title: 'Partner Income' }),
            me &&
              (0, K.jsx)(z.A, {
                isUpdate: ge,
                handleClose: () =>
                  (() => {
                    xe(!1), G((0, T.EA)()), ye({});
                    const e = {
                      page: oe.page + 1,
                      search: Ae || '',
                      type: be,
                      limit: ue || oe.rowsPerPage,
                      partnerType: null === ne || void 0 === ne ? void 0 : ne.value,
                      country: null === te || void 0 === te ? void 0 : te.value,
                      dispatch: G,
                    };
                    G((0, R.dY)(e));
                    const o = {
                      module_type: 'partner_commission',
                      search: Ae,
                      partner_type: null === ne || void 0 === ne ? void 0 : ne.value,
                      saleItemType: be,
                      country: null === te || void 0 === te ? void 0 : te.value,
                      dispatch: G,
                    };
                    G((0, I.yC)(o));
                  })(),
                setOpen: xe,
                open: me,
              }),
            (0, K.jsxs)(u.A, {
              maxWidth: !Z.themeStretch && 'xl',
              children: [
                (0, K.jsx)(O.A, {
                  heading: 'Income',
                  links: [
                    { name: 'Dashboard', href: P.f.dashboard.root },
                    { name: 'Partner Income' },
                  ],
                  action: (0, K.jsxs)(a.A, {
                    spacing: 2,
                    flexDirection: 'row',
                    alignItems: 'center',
                    children: [
                      de &&
                        (null === de || void 0 === de ? void 0 : de.partnerCommissions) &&
                        (null === de ||
                        void 0 === de ||
                        null === ($ = de.partnerCommissions) ||
                        void 0 === $
                          ? void 0
                          : $.length) > 0 &&
                        (0, K.jsx)(d.A, {
                          sx: {
                            borderRadius: '8px',
                            padding: '6px 16px',
                            fontSize: '14px',
                            backgroundColor: '#fda92d',
                            ':hover': { backgroundColor: '#B66816' },
                          },
                          children: (0, K.jsxs)(k.CSVLink, {
                            data: Ue,
                            headers: [
                              { label: 'sl', key: 'sl' },
                              { label: 'Direct Income', key: 'direct_commission' },
                              { label: 'Hierarchy Income', key: 'hierarchy_commission' },
                              { label: 'Priority', key: 'priority' },
                              { label: 'Type', key: 'type' },
                              { label: 'Partner Type', key: 'partner_type' },
                            ],
                            filename: 'Partner Income-List.csv',
                            style: {
                              textDecoration: 'none',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                            },
                            children: [
                              (0, K.jsx)(m.A, { sx: { marginRight: '5px' } }),
                              ' Download (',
                              null === de || void 0 === de ? void 0 : de.partnerCommissions.length,
                              ')',
                            ],
                          }),
                        }),
                      ve &&
                        (0, K.jsx)(d.A, {
                          onClick: () => xe(!0),
                          variant: 'contained',
                          startIcon: (0, K.jsx)(F.A, { icon: 'mingcute:add-line' }),
                          children: 'New Partner Income',
                        }),
                    ],
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, K.jsxs)(r.A, {
                  children: [
                    (0, K.jsxs)(a.A, {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      children: [
                        (0, K.jsx)(x.A, {
                          value: be,
                          onChange: (e, o) => {
                            Pe(o), oe.setPage(0);
                          },
                          sx: {
                            px: 2.5,
                            boxShadow: `inset 0 -2px 0 0 ${(0, g.X4)(Q.palette.grey[500], 0.08)}`,
                          },
                          children:
                            null === Re || void 0 === Re
                              ? void 0
                              : Re.map((e) =>
                                  (0, K.jsx)(
                                    y.A,
                                    {
                                      value: e.value,
                                      label: e.label,
                                      iconPosition: 'end',
                                      icon: (0, K.jsx)(E.A, { color: e.color, children: e.count }),
                                    },
                                    e.value
                                  )
                                ),
                        }),
                        (0, K.jsx)(H.A, {
                          filters: be,
                          onFilters: (e, o) => Ce(o),
                          setSelectedPartnerType: ie,
                          setSelectedCountry: re,
                          type: je,
                          handleChange: (e) => {
                            we(e);
                          },
                        }),
                      ],
                    }),
                    (0, K.jsxs)(h.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: [
                        (0, K.jsx)(V.Uv, {
                          dense: oe.dense,
                          numSelected:
                            null === (q = oe.selected) || void 0 === q ? void 0 : q.length,
                          rowCount: null === Se || void 0 === Se ? void 0 : Se.length,
                          onSelectAllRows: (e) => {
                            oe.onSelectAllRows(
                              e,
                              Se.map((e) => e.id)
                            );
                          },
                          action: (0, K.jsxs)(a.A, {
                            direction: 'row',
                            children: [
                              (0, K.jsx)(c.A, {
                                title: 'Sent',
                                children: (0, K.jsx)(p.A, {
                                  color: 'primary',
                                  children: (0, K.jsx)(F.A, { icon: 'iconamoon:send-fill' }),
                                }),
                              }),
                              (0, K.jsx)(c.A, {
                                title: 'Download',
                                children: (0, K.jsx)(p.A, {
                                  color: 'primary',
                                  children: (0, K.jsx)(F.A, { icon: 'eva:download-outline' }),
                                }),
                              }),
                              (0, K.jsx)(c.A, {
                                title: 'Print',
                                children: (0, K.jsx)(p.A, {
                                  color: 'primary',
                                  children: (0, K.jsx)(F.A, {
                                    icon: 'solar:printer-minimalistic-bold',
                                  }),
                                }),
                              }),
                              (0, K.jsx)(c.A, {
                                title: 'Delete',
                                children: (0, K.jsx)(p.A, {
                                  color: 'primary',
                                  onClick: le.onTrue,
                                  children: (0, K.jsx)(F.A, { icon: 'solar:trash-bin-trash-bold' }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, K.jsx)(L.A, {
                          children: (0, K.jsxs)(s.A, {
                            size: oe.dense ? 'small' : 'medium',
                            sx: { minWidth: 800 },
                            children: [
                              (0, K.jsx)(V.er, {
                                order: oe.order,
                                orderBy: oe.orderBy,
                                headLabel: _e,
                                rowCount: null === Se || void 0 === Se ? void 0 : Se.length,
                                numSelected:
                                  null === (J = oe.selected) || void 0 === J ? void 0 : J.length,
                                onSort: oe.onSort,
                              }),
                              se
                                ? (0, K.jsx)(v.A, {
                                    children: (0, K.jsx)(A.A, {
                                      children: (0, K.jsx)(C.A, {
                                        align: 'center',
                                        colSpan: 12,
                                        sx: { py: 3 },
                                        children: (0, K.jsx)(j.A, {
                                          sx: { textAlign: 'center' },
                                          children: (0, K.jsx)(w.A, { color: 'warning' }),
                                        }),
                                      }),
                                    }),
                                  })
                                : (0, K.jsx)(v.A, {
                                    children: (Se || []).map((e, o) => {
                                      var l;
                                      return (0, K.jsx)(
                                        W.A,
                                        {
                                          index: o,
                                          page: oe.page + 1,
                                          rowsPerPage: ue || oe.rowsPerPage || 5,
                                          handleEditClick: Le,
                                          row: e,
                                          selected:
                                            null === oe ||
                                            void 0 === oe ||
                                            null === (l = oe.selected) ||
                                            void 0 === l
                                              ? void 0
                                              : l.includes(e.id),
                                          onSelectRow: () => oe.onSelectRow(e.id),
                                          onViewRow: () => Fe(e.id),
                                          onEditRow: () => Ee(e.id),
                                          onDeleteRow: () => Te(e.id),
                                          loading: se,
                                          colSpan:
                                            null === _e || void 0 === _e ? void 0 : _e.length,
                                          isDeleteAllowed: pe,
                                          isUpdateAllowed: he,
                                        },
                                        e.id
                                      );
                                    }),
                                  }),
                              (0, K.jsx)(V.Sm, { notFound: Ie }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, K.jsx)(V.We, {
                      count: ke || 0,
                      page: oe.page,
                      rowsPerPage: oe.rowsPerPage,
                      onPageChange: oe.onChangePage,
                      onRowsPerPageChange: oe.onChangeRowsPerPage,
                      dense: oe.dense,
                      onChangeDense: oe.onChangeDense,
                      identifier: ce,
                    }),
                  ],
                }),
              ],
            }),
            (0, K.jsx)(B.T, {
              open: le.value,
              onClose: le.onFalse,
              title: 'Delete',
              content: (0, K.jsxs)(K.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, K.jsxs)('strong', { children: [' ', oe.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, K.jsx)(d.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  le.onFalse();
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
//# sourceMappingURL=5329.d4570ded.chunk.js.map
