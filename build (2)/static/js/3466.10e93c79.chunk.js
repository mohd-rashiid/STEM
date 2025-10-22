'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [3466],
  {
    53466: (e, o, l) => {
      l.r(o), l.d(o, { default: () => $ });
      var n = l(53536),
        i = l(62378),
        t = l(84575),
        r = l(79456),
        s = l(65043),
        a = l(12110),
        d = l(71806),
        c = l(74600),
        u = l(49633),
        v = l(77739),
        p = l(19252),
        h = l(73460),
        m = l(71716),
        x = l(79650),
        g = l(36631),
        y = l(29013),
        C = l(90310),
        j = l(40360),
        b = l(68738),
        A = l(39652),
        P = l(8555),
        w = l(97334),
        S = l(94496),
        f = l(67132),
        k = l(22590),
        _ = l(59229),
        D = l(13877),
        R = l(30743),
        T = l(75618),
        E = l(57606),
        F = l(16236),
        I = l(77804),
        B = l(69600),
        L = l(94857),
        O = l(70074),
        U = l(29070),
        V = l(83858),
        W = l(7805),
        z = l(79837),
        H = l(22562),
        K = l(88947),
        Y = l(70579);
      function $() {
        var e, o, l, $, q, M, N, X;
        const { enqueueSnackbar: G } = (0, L.dh)(),
          J = (0, r.wA)(),
          Q = (0, t.u)(),
          Z = (0, U.Mp)(),
          ee = (0, f.rd)(),
          oe = (0, W.K2)({ defaultOrderBy: 'createdAt' }),
          le = (0, _.C)(),
          [ne, ie] = (0, s.useState)(''),
          [te, re] = (0, s.useState)(''),
          { role: se } = (0, D.B)(),
          {
            loading: ae,
            partnerCommissionList: de,
            ExcelData: ce,
          } = (0, r.d4)((e) => ({
            loading: e.partnerCommission.loading,
            partnerCommissionList: e.partnerCommission.partnerCommission,
            ExcelData: e.excel.ExcelData,
          })),
          ue = 'partnerCommission',
          ve = sessionStorage.getItem(`rowsPerPage_${ue}`),
          [pe, he] = (0, s.useState)(!1),
          [me, xe] = (0, s.useState)({}),
          [ge, ye] = (0, s.useState)(),
          [Ce, je] = (0, s.useState)('school'),
          [be, Ae] = (0, s.useState)(''),
          [Pe, we] = (0, s.useState)([]),
          Se = null === de || void 0 === de ? void 0 : de.total,
          fe = [
            { id: '', label: 'No.' },
            { id: 'type', label: 'Type' },
            { id: 'partner_type', label: 'Partner Type ' },
            { id: 'direct_commission', label: 'Direct Commission' },
            { id: 'hierarchy_commission', label: 'Hierarchy Commission' },
            { id: 'priority', label: 'Priority' },
          ];
        'super_admin' === se &&
          fe.push(
            { id: 'partner', label: 'Partner' },
            { id: 'country', label: 'Country ' },
            { id: '' }
          ),
          'partner' === se && fe.push({ id: '' }),
          console.log(oe.rowsPerPage),
          (0, s.useEffect)(() => {
            const e = {
              page: oe.page + 1,
              type: Ce,
              typeValue: be,
              limit: ve || oe.rowsPerPage,
              partnerType: null === ne || void 0 === ne ? void 0 : ne.value,
              country: null === te || void 0 === te ? void 0 : te.value,
              dispatch: J,
            };
            J((0, E.dY)(e));
          }, [
            J,
            ge,
            oe.page,
            oe.rowsPerPage,
            null === ne || void 0 === ne ? void 0 : ne.value,
            null === te || void 0 === te ? void 0 : te.value,
            Ce,
            ve,
            be,
          ]),
          (0, s.useEffect)(() => {
            we(null === de || void 0 === de ? void 0 : de.partnerCommissions);
          }, [de]);
        const ke = [],
          _e =
            (null !== Pe && void 0 !== Pe && Pe.length,
            !(null !== Pe && void 0 !== Pe && Pe.length)),
          De = [
            {
              value: 'school',
              label: 'School',
              color: 'info',
              count:
                null === de || void 0 === de || null === (e = de.count) || void 0 === e
                  ? void 0
                  : e.totalSchoolCount,
            },
            {
              value: 'course',
              label: 'Course',
              color: 'success',
              count:
                null === de || void 0 === de || null === (o = de.count) || void 0 === o
                  ? void 0
                  : o.totalCourseCount,
            },
            {
              value: 'product',
              label: 'Kit',
              color: 'error',
              count:
                null === de || void 0 === de || null === (l = de.count) || void 0 === l
                  ? void 0
                  : l.totalProductCount,
            },
            {
              value: 'partnership',
              label: 'Partnership',
              color: 'secondary',
              count:
                null === de || void 0 === de || null === ($ = de.count) || void 0 === $
                  ? void 0
                  : $.partnershipCount,
            },
            {
              value: 'other',
              label: 'Other Product',
              color: 'warning',
              count:
                null === de || void 0 === de || null === (q = de.count) || void 0 === q
                  ? void 0
                  : q.otherProductCount,
            },
          ],
          Re = (0, s.useCallback)(
            (e) => {
              const o = null === Pe || void 0 === Pe ? void 0 : Pe.filter((o) => o.id !== e);
              G('Delete success!'),
                we(o),
                oe.onUpdatePageDeleteRow(null === ke || void 0 === ke ? void 0 : ke.length);
            },
            [null === ke || void 0 === ke ? void 0 : ke.length, G, oe, Pe]
          ),
          Te = (0, s.useCallback)(
            (e) => {
              ee.push(k.f.dashboard.invoice.edit(e));
            },
            [ee]
          ),
          Ee = (0, s.useCallback)(
            (e) => {
              ee.push(k.f.dashboard.invoice.details(e));
            },
            [ee]
          ),
          Fe = (e) => {
            e && xe(e), he(!0);
          };
        (0, s.useEffect)(() => {
          const e = {
            module_type: 'partner_commission',
            sort: '',
            date: '',
            search: ge,
            partner: '',
            partner_type: null === ne || void 0 === ne ? void 0 : ne.value,
            lab_model: '',
            status: '',
            saleItemType: Ce,
            type: be,
            country: null === te || void 0 === te ? void 0 : te.value,
            dispatch: J,
          };
          J((0, T.yC)(e));
        }, [
          J,
          ge,
          null === te || void 0 === te ? void 0 : te.value,
          null === ne || void 0 === ne ? void 0 : ne.value,
          Ce,
          be,
        ]);
        const Ie = (0, n.map)(
          null === ce || void 0 === ce ? void 0 : ce.partnerCommissions,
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
        return (0, Y.jsxs)(Y.Fragment, {
          children: [
            (0, Y.jsx)(R.t, { title: 'Partner Commission' }),
            pe &&
              (0, Y.jsx)(H.A, {
                isUpdate: me,
                setOpenCountryId: xe,
                setOpen: he,
                open: pe,
                handleClose: () =>
                  (() => {
                    he(!1), xe({});
                    const e = {
                      page: oe.page + 1,
                      type: Ce,
                      limit: ve || oe.rowsPerPage,
                      partnerType: null === ne || void 0 === ne ? void 0 : ne.value,
                      country: null === te || void 0 === te ? void 0 : te.value,
                      dispatch: J,
                    };
                    J((0, E.dY)(e));
                  })(),
              }),
            (0, Y.jsxs)(p.A, {
              maxWidth: !Z.themeStretch && 'xl',
              children: [
                (0, Y.jsx)(V.A, {
                  heading: 'Income',
                  links: [
                    { name: 'Dashboard', href: k.f.dashboard.root },
                    { name: 'Partner Income' },
                  ],
                  action: (0, Y.jsx)(Y.Fragment, {
                    children:
                      ce &&
                      (null === ce || void 0 === ce ? void 0 : ce.partnerCommissions) &&
                      (null === ce ||
                      void 0 === ce ||
                      null === (M = ce.partnerCommissions) ||
                      void 0 === M
                        ? void 0
                        : M.length) > 0 &&
                      (0, Y.jsx)(u.A, {
                        sx: {
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                        },
                        children: (0, Y.jsxs)(i.CSVLink, {
                          data: Ie,
                          headers: [
                            { label: 'sl', key: 'sl' },
                            { label: 'Direct Commission', key: 'direct_commission' },
                            { label: 'Hierarchy Commission', key: 'hierarchy_commission' },
                            { label: 'Priority', key: 'priority' },
                            { label: 'Type', key: 'type' },
                            { label: 'Partner Type', key: 'partner_type' },
                          ],
                          filename: 'Partner Commission-List.csv',
                          style: {
                            textDecoration: 'none',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                          },
                          children: [
                            (0, Y.jsx)(g.A, { sx: { marginRight: '5px' } }),
                            ' Download (',
                            null === ce || void 0 === ce ? void 0 : ce.partnerCommissions.length,
                            ')',
                          ],
                        }),
                      }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, Y.jsxs)(a.A, {
                  children: [
                    (0, Y.jsxs)(c.A, {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      children: [
                        (0, Y.jsx)(y.A, {
                          value: Ce,
                          onChange: (e, o) => je(o),
                          sx: {
                            px: 2.5,
                            boxShadow: `inset 0 -2px 0 0 ${(0, C.X4)(Q.palette.grey[500], 0.08)}`,
                          },
                          children:
                            null === De || void 0 === De
                              ? void 0
                              : De.map((e) =>
                                  (0, Y.jsx)(
                                    j.A,
                                    {
                                      value: e.value,
                                      label: e.label,
                                      iconPosition: 'end',
                                      icon: (0, Y.jsx)(F.A, { color: e.color, children: e.count }),
                                    },
                                    e.value
                                  )
                                ),
                        }),
                        (0, Y.jsx)(K.A, {
                          filters: Ce,
                          onFilters: (e, o) => ye(o),
                          setSelectedPartnerType: ie,
                          setSelectedCountry: re,
                          handleChange: (e) => {
                            Ae(e);
                          },
                        }),
                      ],
                    }),
                    (0, Y.jsxs)(x.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: [
                        (0, Y.jsx)(W.Uv, {
                          dense: oe.dense,
                          numSelected:
                            null === (N = oe.selected) || void 0 === N ? void 0 : N.length,
                          rowCount: null === Pe || void 0 === Pe ? void 0 : Pe.length,
                          onSelectAllRows: (e) => {
                            oe.onSelectAllRows(
                              e,
                              Pe.map((e) => e.id)
                            );
                          },
                          action: (0, Y.jsxs)(c.A, {
                            direction: 'row',
                            children: [
                              (0, Y.jsx)(v.A, {
                                title: 'Sent',
                                children: (0, Y.jsx)(m.A, {
                                  color: 'primary',
                                  children: (0, Y.jsx)(I.A, { icon: 'iconamoon:send-fill' }),
                                }),
                              }),
                              (0, Y.jsx)(v.A, {
                                title: 'Download',
                                children: (0, Y.jsx)(m.A, {
                                  color: 'primary',
                                  children: (0, Y.jsx)(I.A, { icon: 'eva:download-outline' }),
                                }),
                              }),
                              (0, Y.jsx)(v.A, {
                                title: 'Print',
                                children: (0, Y.jsx)(m.A, {
                                  color: 'primary',
                                  children: (0, Y.jsx)(I.A, {
                                    icon: 'solar:printer-minimalistic-bold',
                                  }),
                                }),
                              }),
                              (0, Y.jsx)(v.A, {
                                title: 'Delete',
                                children: (0, Y.jsx)(m.A, {
                                  color: 'primary',
                                  onClick: le.onTrue,
                                  children: (0, Y.jsx)(I.A, { icon: 'solar:trash-bin-trash-bold' }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, Y.jsx)(B.A, {
                          children: (0, Y.jsxs)(d.A, {
                            size: oe.dense ? 'small' : 'medium',
                            sx: { minWidth: 800 },
                            children: [
                              (0, Y.jsx)(W.er, {
                                order: oe.order,
                                orderBy: oe.orderBy,
                                headLabel: fe,
                                rowCount: null === Pe || void 0 === Pe ? void 0 : Pe.length,
                                numSelected:
                                  null === (X = oe.selected) || void 0 === X ? void 0 : X.length,
                                onSort: oe.onSort,
                              }),
                              ae
                                ? (0, Y.jsx)(h.A, {
                                    children: (0, Y.jsx)(b.A, {
                                      children: (0, Y.jsxs)(A.A, {
                                        align: 'center',
                                        colSpan: 12,
                                        sx: { py: 3 },
                                        children: [
                                          (0, Y.jsx)(P.A, {
                                            sx: { textAlign: 'center' },
                                            children: (0, Y.jsx)(w.A, { color: 'warning' }),
                                          }),
                                          (null === ge || void 0 === ge ? void 0 : ge.length) > 0 &&
                                            (0, Y.jsx)(S.A, {
                                              variant: 'body2',
                                              children:
                                                'Try checking for typos or using complete words.',
                                            }),
                                        ],
                                      }),
                                    }),
                                  })
                                : (0, Y.jsx)(h.A, {
                                    children: (Pe || []).map((e, o) => {
                                      var l;
                                      return (0, Y.jsx)(
                                        z.A,
                                        {
                                          index: o,
                                          page: oe.page + 1,
                                          rowsPerPage: ve || oe.rowsPerPage || 5,
                                          handleEditClick: Fe,
                                          row: e,
                                          selected:
                                            null === oe ||
                                            void 0 === oe ||
                                            null === (l = oe.selected) ||
                                            void 0 === l
                                              ? void 0
                                              : l.includes(e.id),
                                          onSelectRow: () => oe.onSelectRow(e.id),
                                          onViewRow: () => Ee(e.id),
                                          onEditRow: () => Te(e.id),
                                          onDeleteRow: () => Re(e.id),
                                          loading: ae,
                                          colSpan:
                                            null === fe || void 0 === fe ? void 0 : fe.length,
                                        },
                                        e.id
                                      );
                                    }),
                                  }),
                              !(null !== Pe && void 0 !== Pe && Pe.length) &&
                                (0, Y.jsx)(W.Sm, { notFound: _e }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, Y.jsx)(W.We, {
                      count: Se || 0,
                      page: oe.page,
                      rowsPerPage: oe.rowsPerPage,
                      onPageChange: oe.onChangePage,
                      onRowsPerPageChange: oe.onChangeRowsPerPage,
                      dense: oe.dense,
                      onChangeDense: oe.onChangeDense,
                      identifier: ue,
                    }),
                  ],
                }),
              ],
            }),
            (0, Y.jsx)(O.T, {
              open: le.value,
              onClose: le.onFalse,
              title: 'Delete',
              content: (0, Y.jsxs)(Y.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, Y.jsxs)('strong', { children: [' ', oe.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, Y.jsx)(u.A, {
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
//# sourceMappingURL=3466.10e93c79.chunk.js.map
