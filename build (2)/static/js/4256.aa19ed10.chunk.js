'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [4256],
  {
    14256: (e, l, n) => {
      n.r(l), n.d(l, { default: () => ne });
      var t = n(53536),
        i = n(62378),
        r = n(84575),
        a = n(65043),
        o = n(79456),
        s = n(12110),
        d = n(49633),
        c = n(19252),
        u = n(74600),
        p = n(29013),
        h = n(90310),
        v = n(40360),
        x = n(36631),
        g = n(22590),
        A = n(59229),
        j = n(30743),
        f = n(39243),
        y = n(75618),
        m = n(77804),
        b = n(7805),
        _ = n(70074),
        S = n(29070),
        P = n(83858),
        C = n(2934),
        w = n(73216),
        k = n(47260),
        T = n(79650),
        D = n(71806),
        I = n(73460),
        R = n(68738),
        L = n(39652),
        O = n(8555),
        E = n(97334),
        F = n(94496),
        z = n(26487),
        B = n(71716),
        N = n(41020),
        $ = n(94814),
        M = n(13877),
        W = n(73705),
        q = n(16236),
        H = n(89665),
        V = n(50402),
        X = n(67784),
        J = n(51787),
        Z = n(45376),
        G = n(96446),
        K = n(22227),
        Q = n(40846),
        U = n(70579);
      function Y(e) {
        let {
          filters: l,
          isSearchAvailable: n,
          setSelectedPartnerType: t,
          onFilters: i,
          setPage: r,
          filterData: s,
        } = e;
        const d = (0, Q.f)(),
          c = (0, o.wA)(),
          { data: p } = (0, M.gr)('partnerType'),
          { partnerType: h } = (0, o.d4)((e) => ({ partnerType: e.partnerType.partnerType })),
          v = (0, a.useCallback)(
            (e) => {
              i('name', e.target.value);
            },
            [i]
          ),
          [x, g] = (0, a.useState)(''),
          A = [
            { label: 'All', value: '' },
            ...((null === h || void 0 === h ? void 0 : h.partnerTypes) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          j = (e) => {
            g(e.target.value);
          };
        return (
          (0, a.useEffect)(() => {
            if ('country_head' === p) {
              const e = { page: '', search: x, dispatch: c, limit: '', sort: '' };
              c((0, K.sN)(e));
            }
          }, [c, x, p]),
          (0, U.jsxs)(U.Fragment, {
            children: [
              (0, U.jsxs)(u.A, {
                spacing: 2,
                alignItems: { xs: 'flex-end', md: 'center' },
                justifyContent: 'space-between',
                direction: { xs: 'column', md: 'row' },
                sx: { p: 2.5, pr: { xs: 2.5, md: 1 } },
                children: [
                  n &&
                    (0, U.jsx)(u.A, {
                      direction: 'row',
                      alignItems: 'center',
                      spacing: 2,
                      flexGrow: 1,
                      sx: { width: 1 },
                      lg: 6,
                      children: (0, U.jsx)(X.A, {
                        fullWidth: !0,
                        value: l.name,
                        onChange: v,
                        placeholder: 'Search for a partner',
                        size: 'small',
                        className: 'small-select',
                        InputProps: {
                          startAdornment: (0, U.jsx)(J.A, {
                            position: 'start',
                            children: (0, U.jsx)(m.A, {
                              icon: 'eva:search-fill',
                              sx: { color: 'text.disabled' },
                            }),
                          }),
                        },
                      }),
                    }),
                  'country_head' === p &&
                    (0, U.jsx)(u.A, {
                      flexDirection: 'row',
                      children: (0, U.jsx)(u.A, {
                        lg: 3,
                        children: (0, U.jsx)(Z.A, {
                          id: 'partnerType-select-demo',
                          sx: { width: 300 },
                          options: A,
                          autoHighlight: !0,
                          size: 'small',
                          className: 'small-select',
                          getOptionLabel: (e) => e.label,
                          onChange: (e, l) => {
                            t(l || ''),
                              null === s || void 0 === s || s.setSelectedPartnerType(l || ''),
                              r(0);
                          },
                          renderOption: (e, l) =>
                            (0, U.jsx)(G.A, {
                              component: 'li',
                              sx: { '& > img': { mr: 2, flexShrink: 0 } },
                              ...e,
                              children: null === l || void 0 === l ? void 0 : l.label,
                            }),
                          renderInput: (e) =>
                            (0, U.jsx)(X.A, {
                              ...e,
                              label: 'Partner Type',
                              onChange: j,
                              inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                            }),
                        }),
                      }),
                    }),
                ],
              }),
              (0, U.jsxs)(Q.A, {
                open: d.open,
                onClose: d.onClose,
                arrow: 'right-top',
                sx: { width: 140 },
                children: [
                  (0, U.jsxs)($.A, {
                    onClick: () => {
                      d.onClose();
                    },
                    children: [
                      (0, U.jsx)(m.A, { icon: 'solar:printer-minimalistic-bold' }),
                      'Print',
                    ],
                  }),
                  (0, U.jsxs)($.A, {
                    onClick: () => {
                      d.onClose();
                    },
                    children: [(0, U.jsx)(m.A, { icon: 'solar:import-bold' }), 'Import'],
                  }),
                  (0, U.jsxs)($.A, {
                    onClick: () => {
                      d.onClose();
                    },
                    children: [(0, U.jsx)(m.A, { icon: 'solar:export-bold' }), 'Export'],
                  }),
                ],
              }),
            ],
          })
        );
      }
      function ee(e) {
        var l, n, t, i;
        let { filterData: s } = e;
        const d = (0, o.wA)(),
          c = (0, w.Zp)(),
          { role: x } = (0, M.B)(),
          A = (0, r.u)(),
          {
            loading: j,
            partnersList: y,
            partnerProfile: _,
          } = (0, o.d4)((e) => {
            var l;
            return {
              loading: e.partner.loading,
              partnersList: e.partner.directPartner,
              countryList: e.country.country,
              partnerTypesList: e.partnerType.partnerType,
              partnerProfile:
                null === (l = e.partner.profile) || void 0 === l ? void 0 : l.findPartner,
            };
          }),
          [S, P] = (0, a.useState)(''),
          [C, X] = (0, a.useState)(),
          J = 'partner',
          Z = sessionStorage.getItem(`rowsPerPage_${J}`),
          [G, K] = (0, a.useState)(null),
          [Q, ee] = (0, a.useState)({ _id: '', name: '' }),
          [le, ne] = (0, a.useState)(!1),
          [te, ie] = (0, a.useState)('asc'),
          [re, ae] = (0, a.useState)(''),
          [oe, se] = (0, a.useState)([]),
          [de, ce] = (0, a.useState)(''),
          [ue, pe] = (0, a.useState)(0),
          [he, ve] = (0, a.useState)(5),
          xe = null === y || void 0 === y ? void 0 : y.total,
          ge = [
            { _id: 'name', label: 'Name', alignRight: !1 },
            { _id: 'phone', label: 'Phone', alignRight: !1 },
            { _id: 'type', label: 'Type', alignRight: !1 },
            { _id: 'partner_type', label: 'Partner Type', alignRight: !1 },
            { _id: 'head_partner', label: 'Head Partner', alignRight: !1 },
            { _id: 'createdAt', label: 'Joined on', alignRight: !1 },
          ];
        'super_admin' === x && ge.push({ _id: '' }),
          'sub_head' !== (null === _ || void 0 === _ ? void 0 : _.type) &&
            ge.push({ _id: '', label: 'Action', alignRight: !0 }),
          (0, a.useEffect)(() => {
            var e, l;
            const n = {
              page: ue + 1,
              search: de,
              dispatch: d,
              limit: Z || he,
              type: S,
              partner_type: null === C || void 0 === C ? void 0 : C.value,
              country:
                (null === _ || void 0 === _ || null === (e = _.country) || void 0 === e
                  ? void 0
                  : e._id) &&
                (null === _ || void 0 === _ || null === (l = _.country) || void 0 === l
                  ? void 0
                  : l._id),
              partnerType: null === _ || void 0 === _ ? void 0 : _.type,
            };
            d((0, f.b2)(n));
          }, [d, ue, S, he, de, C, Z, _]);
        const Ae = () => {
            K(null);
          },
          je = () => {
            ne(!1);
          },
          fe = ue > 0 ? Math.max(0, (1 + ue) * he - xe) : 0,
          ye = (e) => {
            c(g.f.dashboard.partner_view(e), { state: e });
          };
        console.log(y);
        const me = [
            {
              value: '',
              label: 'All',
              color: 'default',
              count: null === y || void 0 === y ? void 0 : y.total,
            },
            {
              value: 'affiliate',
              label: 'Company Promoter',
              color: 'info',
              count:
                null === y || void 0 === y || null === (l = y.count) || void 0 === l
                  ? void 0
                  : l.affiliate,
            },
            {
              value: 'franchise',
              label: 'Learning Center',
              color: 'success',
              count:
                null === y || void 0 === y || null === (n = y.count) || void 0 === n
                  ? void 0
                  : n.franchise,
            },
            {
              value: 'sub_head',
              label: 'Sub Partner',
              color: 'error',
              count:
                null === y || void 0 === y || null === (t = y.count) || void 0 === t
                  ? void 0
                  : t.sub_head,
            },
          ],
          be = (e) => {
            switch (e) {
              case 'country_head':
                return 'Partner';
              case 'sub_head':
                return 'Sub Partner';
              case 'affiliate':
                return 'Company Promoter';
              default:
                return 'Franchise';
            }
          };
        return (0, U.jsxs)(U.Fragment, {
          children: [
            (0, U.jsx)(V.A, {
              onConfirmClick: () => {
                const e = {
                  dispatch: d,
                  partnerId: null === Q || void 0 === Q ? void 0 : Q._id,
                  handleCloseDeleteDialog: je,
                };
                d((0, f.wH)(e));
              },
              setOpen: ne,
              open: le,
              item: [Q.name],
              title: 'Partner',
            }),
            'sub_head' !== (null === _ || void 0 === _ ? void 0 : _.type) &&
              (0, U.jsx)(u.A, {
                direction: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                mt: 2,
                children: (0, U.jsx)(p.A, {
                  value: S,
                  onChange: (e, l) => {
                    P(l), null === s || void 0 === s || s.setSort(l);
                  },
                  sx: {
                    px: 2.5,
                    boxShadow: `inset 0 -2px 0 0 ${(0, h.X4)(A.palette.grey[500], 0.08)}`,
                  },
                  children:
                    null === me || void 0 === me
                      ? void 0
                      : me.map((e) =>
                          (0, U.jsx)(
                            v.A,
                            {
                              value: e.value,
                              label: e.label,
                              iconPosition: 'end',
                              icon: (0, U.jsx)(q.A, {
                                variant: 'all' === e.value || e.value === S ? 'filled' : 'soft',
                                color: e.color,
                                children: e.count,
                              }),
                            },
                            e.value
                          )
                        ),
                }),
              }),
            (0, U.jsx)(u.A, {
              children: (0, U.jsx)(u.A, {
                direction: 'row',
                sx: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
                children: (0, U.jsx)(u.A, {
                  children: (0, U.jsx)(Y, {
                    filters: S,
                    isSearchAvailable: !0,
                    onFilters: (e, l) => {
                      ce(l), null === s || void 0 === s || s.setSearchText(l);
                    },
                    setSelectedPartnerType: X,
                    setPage: pe,
                    filterData: s,
                  }),
                }),
              }),
            }),
            (0, U.jsx)(T.A, {
              sx: { minWidth: 800 },
              children: (0, U.jsxs)(D.A, {
                children: [
                  j &&
                    (0, U.jsx)(I.A, {
                      children: (0, U.jsx)(R.A, {
                        children: (0, U.jsxs)(L.A, {
                          align: 'center',
                          colSpan: 12,
                          sx: { py: 3 },
                          children: [
                            (0, U.jsx)(O.A, {
                              sx: { textAlign: 'center' },
                              children: (0, U.jsx)(E.A, { color: 'warning' }),
                            }),
                            (null === de || void 0 === de ? void 0 : de.length) > 0 &&
                              (0, U.jsx)(F.A, {
                                variant: 'body2',
                                children: 'Try checking for typos or using complete words.',
                              }),
                          ],
                        }),
                      }),
                    }),
                  (null === y || void 0 === y ? void 0 : y.partners) <= 0
                    ? (0, U.jsx)(I.A, {
                        children: (0, U.jsx)(R.A, {
                          children: (0, U.jsx)(L.A, {
                            align: 'center',
                            colSpan: 12,
                            sx: { py: 3 },
                            children: (0, U.jsx)(O.A, {
                              sx: { textAlign: 'center' },
                              children: (0, U.jsx)(F.A, {
                                variant: 'h6',
                                paragraph: !0,
                                children: 'No Partners yet!',
                              }),
                            }),
                          }),
                        }),
                      })
                    : (0, U.jsxs)(U.Fragment, {
                        children: [
                          (0, U.jsx)(H.A, {
                            order: te,
                            orderBy: re,
                            headLabel: ge,
                            rowCount: xe,
                            onRequestSort: (e, l) => {
                              ie(re === l && 'asc' === te ? 'desc' : 'asc'), ae(l);
                            },
                            numSelected: oe.length,
                            onSelectAllClick: (e) => {
                              if (e.target.checked) {
                                var l;
                                const e =
                                  null === y ||
                                  void 0 === y ||
                                  null === (l = y.list) ||
                                  void 0 === l
                                    ? void 0
                                    : l.map((e) => e._id);
                                se(e);
                              } else se([]);
                            },
                          }),
                          (0, U.jsxs)(I.A, {
                            children: [
                              null === y ||
                              void 0 === y ||
                              null === (i = y.partners) ||
                              void 0 === i
                                ? void 0
                                : i.map((e) => {
                                    const {
                                        _id: l,
                                        name: n,
                                        type: t,
                                        head_partner: i,
                                        phone: r,
                                        partner_type: a,
                                        createdAt: o,
                                        country_code: s,
                                      } = e,
                                      d = -1 !== oe.indexOf(l),
                                      c =
                                        null !== s && void 0 !== s && s.startsWith('+')
                                          ? null === s || void 0 === s
                                            ? void 0
                                            : s.slice(1)
                                          : `${s}`,
                                      p = s ? `+${c} ${r}` : r;
                                    return (0, U.jsxs)(
                                      R.A,
                                      {
                                        hover: !0,
                                        tabIndex: -1,
                                        role: 'checkbox',
                                        selected: d,
                                        children: [
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children: (0, U.jsx)(u.A, {
                                              direction: 'row',
                                              alignItems: 'center',
                                              spacing: 2,
                                              sx: { cursor: 'pointer' },
                                              onClick: () => ye(l),
                                              children: n,
                                            }),
                                          }),
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children: r ? p : '-----',
                                          }),
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children: (0, U.jsx)(z.A, {
                                              color: 'default',
                                              variant: 'outlined',
                                              size: 'small',
                                              label: be(t),
                                            }),
                                          }),
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children:
                                              null !== a && void 0 !== a && a.title
                                                ? (0, U.jsx)(z.A, {
                                                    label:
                                                      null === a || void 0 === a ? void 0 : a.title,
                                                    color: 'warning',
                                                    size: 'small',
                                                  })
                                                : '---',
                                          }),
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children: null === i || void 0 === i ? void 0 : i.name,
                                          }),
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children: (0, W.ts)(o),
                                          }),
                                          'sub_head' !==
                                            (null === _ || void 0 === _ ? void 0 : _.type) &&
                                            (0, U.jsx)(L.A, {
                                              align: 'right',
                                              children: (0, U.jsx)(u.A, {
                                                direction: 'row',
                                                alignItems: 'center',
                                                justifyContent: 'end',
                                                children: (0, U.jsx)(B.A, {
                                                  size: 'large',
                                                  color: 'inherit',
                                                  onClick: () => ye(l),
                                                  children: (0, U.jsx)(k.A, {
                                                    titleAccess: 'View Deatils',
                                                  }),
                                                }),
                                              }),
                                            }),
                                        ],
                                      },
                                      `${l}-staff-table`
                                    );
                                  }),
                              fe > 0 &&
                                (0, U.jsx)(R.A, {
                                  style: { height: 53 * fe },
                                  children: (0, U.jsx)(L.A, { colSpan: 6 }),
                                }),
                            ],
                          }),
                        ],
                      }),
                ],
              }),
            }),
            (0, U.jsx)(b.We, {
              rowsPerPageOptions: [1, 5, 10, 25],
              count: xe,
              page: ue,
              onPageChange: (e, l) => {
                pe(l);
              },
              onRowsPerPageChange: (e) => {
                pe(0), ve(parseInt(e.target.value, 10));
              },
              identifier: J,
            }),
            (0, U.jsxs)(N.Ay, {
              open: Boolean(G),
              anchorEl: G,
              onClose: Ae,
              anchorOrigin: { vertical: 'top', horizontal: 'left' },
              transformOrigin: { vertical: 'top', horizontal: 'right' },
              PaperProps: {
                sx: {
                  p: 1,
                  width: 140,
                  '& .MuiMenuItem-root': { px: 1, typography: 'body2', borderRadius: 0.75 },
                },
              },
              children: [
                (0, U.jsxs)($.A, {
                  onClick: () => ye(null),
                  children: [(0, U.jsx)(m.A, { icon: 'eva:edit-fill', sx: { mr: 2 } }), 'Edit'],
                }),
                (0, U.jsxs)($.A, {
                  onClick: (e, l) => {
                    ee({ _id: e, name: l }), Ae(), ne(!0);
                  },
                  sx: { color: 'error.main' },
                  children: [
                    (0, U.jsx)(m.A, { icon: 'eva:trash-2-outline', sx: { mr: 2 } }),
                    'Delete',
                  ],
                }),
              ],
            }),
          ],
        });
      }
      function le(e) {
        var l, n, t, i;
        let { filterData: s } = e;
        const d = (0, o.wA)(),
          c = (0, w.Zp)(),
          { role: x } = (0, M.B)(),
          A = (0, r.u)(),
          {
            loading: y,
            partnersList: _,
            partnerProfile: S,
          } = (0, o.d4)((e) => {
            var l;
            return {
              loading: e.partner.loading,
              partnersList: e.partner.partner,
              countryList: e.country.country,
              partnerTypesList: e.partnerType.partnerType,
              partnerProfile:
                null === (l = e.partner.profile) || void 0 === l ? void 0 : l.findPartner,
            };
          }),
          [P, X] = (0, a.useState)(''),
          [J, Z] = (0, a.useState)(),
          G = 'sub-partner',
          K = sessionStorage.getItem(`rowsPerPage_${G}`),
          [Q, ee] = (0, a.useState)(null),
          [le, ne] = (0, a.useState)({ _id: '', name: '' }),
          [te, ie] = (0, a.useState)(!1),
          [re, ae] = (0, a.useState)(!1),
          [oe, se] = (0, a.useState)('asc'),
          [de, ce] = (0, a.useState)(''),
          [ue, pe] = (0, a.useState)([]),
          [he, ve] = (0, a.useState)(''),
          [xe, ge] = (0, a.useState)(0),
          [Ae, je] = (0, a.useState)(5),
          fe = null === _ || void 0 === _ ? void 0 : _.total,
          ye = [
            { _id: 'name', label: 'Name', alignRight: !1 },
            { _id: 'phone', label: 'Phone', alignRight: !1 },
            { _id: 'type', label: 'Type', alignRight: !1 },
            { _id: 'partner_type', label: 'Partner Type', alignRight: !1 },
            { _id: 'head_partner', label: 'Head Partner', alignRight: !1 },
            { _id: 'createdAt', label: 'Joined on', alignRight: !1 },
          ];
        'super_admin' === x && ye.push({ _id: '' }),
          'sub_head' !== (null === S || void 0 === S ? void 0 : S.type) &&
            ye.push({ _id: '', label: 'Action', alignRight: !0 }),
          (0, a.useEffect)(() => {
            var e, l;
            const n = {
              page: xe + 1,
              search: he,
              dispatch: d,
              limit: K || Ae,
              type: P,
              partner_type: null === J || void 0 === J ? void 0 : J.value,
              country:
                (null === S || void 0 === S || null === (e = S.country) || void 0 === e
                  ? void 0
                  : e._id) &&
                (null === S || void 0 === S || null === (l = S.country) || void 0 === l
                  ? void 0
                  : l._id),
              partnerType: null === S || void 0 === S ? void 0 : S.type,
            };
            d((0, f.g9)(n));
          }, [d, xe, P, Ae, he, J, K, S]);
        const me = () => {
            ee(null);
          },
          be = () => {
            ae(!1);
          },
          _e = xe > 0 ? Math.max(0, (1 + xe) * Ae - fe) : 0,
          Se = (e) => {
            c(g.f.dashboard.partner_view(e), { state: e });
          };
        console.log(_);
        const Pe = [
            {
              value: '',
              label: 'All',
              color: 'default',
              count: null === _ || void 0 === _ ? void 0 : _.total,
            },
            {
              value: 'affiliate',
              label: 'Company Promoter',
              color: 'info',
              count:
                null === _ || void 0 === _ || null === (l = _.count) || void 0 === l
                  ? void 0
                  : l.affiliate,
            },
            {
              value: 'franchise',
              label: 'Learning Center',
              color: 'success',
              count:
                null === _ || void 0 === _ || null === (n = _.count) || void 0 === n
                  ? void 0
                  : n.franchise,
            },
            {
              value: 'sub_head',
              label: 'Sub Partner',
              color: 'error',
              count:
                null === _ || void 0 === _ || null === (t = _.count) || void 0 === t
                  ? void 0
                  : t.sub_head,
            },
          ],
          Ce = (e) => {
            switch (e) {
              case 'country_head':
                return 'Partner';
              case 'sub_head':
                return 'Sub Partner';
              case 'affiliate':
                return 'Company Promoter';
              default:
                return 'Franchise';
            }
          };
        return (0, U.jsxs)(U.Fragment, {
          children: [
            (0, U.jsx)(j.t, { title: 'Partners' }),
            te &&
              (0, U.jsx)(C.A, {
                setOpen: ie,
                open: te,
                handleClose: () =>
                  (() => {
                    var e, l;
                    ie(!1);
                    const n = {
                      page: xe + 1,
                      search: he,
                      dispatch: d,
                      limit: K || Ae,
                      type: P,
                      partner_type: null === J || void 0 === J ? void 0 : J.value,
                      country:
                        (null === S || void 0 === S || null === (e = S.country) || void 0 === e
                          ? void 0
                          : e._id) &&
                        (null === S || void 0 === S || null === (l = S.country) || void 0 === l
                          ? void 0
                          : l._id),
                      partnerType: null === S || void 0 === S ? void 0 : S.type,
                    };
                    d((0, f.g9)(n));
                  })(),
              }),
            (0, U.jsx)(V.A, {
              onConfirmClick: () => {
                const e = {
                  dispatch: d,
                  partnerId: null === le || void 0 === le ? void 0 : le._id,
                  handleCloseDeleteDialog: be,
                };
                d((0, f.wH)(e));
              },
              setOpen: ae,
              open: re,
              item: [le.name],
              title: 'Partner',
            }),
            'sub_head' !== (null === S || void 0 === S ? void 0 : S.type) &&
              (0, U.jsx)(u.A, {
                mt: 2,
                children: (0, U.jsx)(p.A, {
                  value: P,
                  onChange: (e, l) => {
                    X(l), null === s || void 0 === s || s.setSort(l);
                  },
                  sx: {
                    px: 2.5,
                    boxShadow: `inset 0 -2px 0 0 ${(0, h.X4)(A.palette.grey[500], 0.08)}`,
                  },
                  children:
                    null === Pe || void 0 === Pe
                      ? void 0
                      : Pe.map((e) =>
                          (0, U.jsx)(
                            v.A,
                            {
                              value: e.value,
                              label: e.label,
                              iconPosition: 'end',
                              icon: (0, U.jsx)(q.A, {
                                variant: 'all' === e.value || e.value === P ? 'filled' : 'soft',
                                color: e.color,
                                children: e.count,
                              }),
                            },
                            e.value
                          )
                        ),
                }),
              }),
            (0, U.jsx)(u.A, {
              children: (0, U.jsx)(u.A, {
                direction: 'row',
                sx: { display: 'flex', alignItems: 'center', justifyContent: 'start' },
                children: (0, U.jsx)(u.A, {
                  children: (0, U.jsx)(Y, {
                    filters: P,
                    isSearchAvailable: !0,
                    onFilters: (e, l) => {
                      ve(l), null === s || void 0 === s || s.setSearchText(l);
                    },
                    setSelectedPartnerType: Z,
                    setPage: ge,
                    filterData: s,
                  }),
                }),
              }),
            }),
            (0, U.jsx)(T.A, {
              sx: { minWidth: 800 },
              children: (0, U.jsxs)(D.A, {
                children: [
                  y &&
                    (0, U.jsx)(I.A, {
                      children: (0, U.jsx)(R.A, {
                        children: (0, U.jsxs)(L.A, {
                          align: 'center',
                          colSpan: 12,
                          sx: { py: 3 },
                          children: [
                            (0, U.jsx)(O.A, {
                              sx: { textAlign: 'center' },
                              children: (0, U.jsx)(E.A, { color: 'warning' }),
                            }),
                            (null === he || void 0 === he ? void 0 : he.length) > 0 &&
                              (0, U.jsx)(F.A, {
                                variant: 'body2',
                                children: 'Try checking for typos or using complete words.',
                              }),
                          ],
                        }),
                      }),
                    }),
                  (null === _ || void 0 === _ ? void 0 : _.partners) <= 0
                    ? (0, U.jsx)(I.A, {
                        children: (0, U.jsx)(R.A, {
                          children: (0, U.jsx)(L.A, {
                            align: 'center',
                            colSpan: 12,
                            sx: { py: 3 },
                            children: (0, U.jsx)(O.A, {
                              sx: { textAlign: 'center' },
                              children: (0, U.jsx)(F.A, {
                                variant: 'h6',
                                paragraph: !0,
                                children: 'No Partners yet!',
                              }),
                            }),
                          }),
                        }),
                      })
                    : (0, U.jsxs)(U.Fragment, {
                        children: [
                          (0, U.jsx)(H.A, {
                            order: oe,
                            orderBy: de,
                            headLabel: ye,
                            rowCount: fe,
                            onRequestSort: (e, l) => {
                              se(de === l && 'asc' === oe ? 'desc' : 'asc'), ce(l);
                            },
                            numSelected: ue.length,
                            onSelectAllClick: (e) => {
                              if (e.target.checked) {
                                var l;
                                const e =
                                  null === _ ||
                                  void 0 === _ ||
                                  null === (l = _.list) ||
                                  void 0 === l
                                    ? void 0
                                    : l.map((e) => e._id);
                                pe(e);
                              } else pe([]);
                            },
                          }),
                          (0, U.jsxs)(I.A, {
                            children: [
                              null === _ ||
                              void 0 === _ ||
                              null === (i = _.partners) ||
                              void 0 === i
                                ? void 0
                                : i.map((e) => {
                                    const {
                                        _id: l,
                                        name: n,
                                        type: t,
                                        head_partner: i,
                                        phone: r,
                                        partner_type: a,
                                        createdAt: o,
                                      } = e,
                                      s = -1 !== ue.indexOf(l);
                                    return (0, U.jsxs)(
                                      R.A,
                                      {
                                        hover: !0,
                                        tabIndex: -1,
                                        role: 'checkbox',
                                        selected: s,
                                        children: [
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children: (0, U.jsx)(u.A, {
                                              direction: 'row',
                                              alignItems: 'center',
                                              spacing: 2,
                                              sx: { cursor: 'pointer' },
                                              onClick: () => Se(l),
                                              children: n,
                                            }),
                                          }),
                                          (0, U.jsx)(L.A, { align: 'left', children: r }),
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children: (0, U.jsx)(z.A, {
                                              color: 'default',
                                              variant: 'outlined',
                                              size: 'small',
                                              label: Ce(t),
                                            }),
                                          }),
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children:
                                              null !== a && void 0 !== a && a.title
                                                ? (0, U.jsx)(z.A, {
                                                    label:
                                                      null === a || void 0 === a ? void 0 : a.title,
                                                    color: 'warning',
                                                    size: 'small',
                                                  })
                                                : '---',
                                          }),
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children: null === i || void 0 === i ? void 0 : i.name,
                                          }),
                                          (0, U.jsx)(L.A, {
                                            align: 'left',
                                            children: (0, W.ts)(o),
                                          }),
                                          'sub_head' !==
                                            (null === S || void 0 === S ? void 0 : S.type) &&
                                            (0, U.jsx)(L.A, {
                                              align: 'right',
                                              children: (0, U.jsx)(u.A, {
                                                direction: 'row',
                                                alignItems: 'center',
                                                justifyContent: 'end',
                                                children: (0, U.jsx)(B.A, {
                                                  size: 'large',
                                                  color: 'inherit',
                                                  onClick: () => Se(l),
                                                  children: (0, U.jsx)(k.A, {
                                                    titleAccess: 'View Deatils',
                                                  }),
                                                }),
                                              }),
                                            }),
                                        ],
                                      },
                                      `${l}-staff-table`
                                    );
                                  }),
                              _e > 0 &&
                                (0, U.jsx)(R.A, {
                                  style: { height: 53 * _e },
                                  children: (0, U.jsx)(L.A, { colSpan: 6 }),
                                }),
                            ],
                          }),
                        ],
                      }),
                ],
              }),
            }),
            (0, U.jsx)(b.We, {
              rowsPerPageOptions: [1, 5, 10, 25],
              count: fe,
              page: xe,
              onPageChange: (e, l) => {
                ge(l);
              },
              onRowsPerPageChange: (e) => {
                ge(0), je(parseInt(e.target.value, 10));
              },
              identifier: G,
            }),
            (0, U.jsxs)(N.Ay, {
              open: Boolean(Q),
              anchorEl: Q,
              onClose: me,
              anchorOrigin: { vertical: 'top', horizontal: 'left' },
              transformOrigin: { vertical: 'top', horizontal: 'right' },
              PaperProps: {
                sx: {
                  p: 1,
                  width: 140,
                  '& .MuiMenuItem-root': { px: 1, typography: 'body2', borderRadius: 0.75 },
                },
              },
              children: [
                (0, U.jsxs)($.A, {
                  onClick: () => Se(null),
                  children: [(0, U.jsx)(m.A, { icon: 'eva:edit-fill', sx: { mr: 2 } }), 'Edit'],
                }),
                (0, U.jsxs)($.A, {
                  onClick: (e, l) => {
                    ne({ _id: e, name: l }), me(), ae(!0);
                  },
                  sx: { color: 'error.main' },
                  children: [
                    (0, U.jsx)(m.A, { icon: 'eva:trash-2-outline', sx: { mr: 2 } }),
                    'Delete',
                  ],
                }),
              ],
            }),
          ],
        });
      }
      function ne() {
        var e;
        const l = (0, S.Mp)(),
          n = (0, r.u)(),
          w = (0, b.K2)({ defaultOrderBy: 'createdAt' }),
          k = (0, A.C)(),
          T = (0, o.wA)(),
          { partnerProfile: D, ExcelData: I } = (0, o.d4)((e) => {
            var l;
            return {
              partnerProfile:
                null === (l = e.partner.profile) || void 0 === l ? void 0 : l.findPartner,
              ExcelData: e.excel.ExcelData,
            };
          }),
          [R, L] = (0, a.useState)('direct'),
          [O, E] = (0, a.useState)(''),
          [F, z] = (0, a.useState)(),
          [B, N] = (0, a.useState)(''),
          [$, M] = (0, a.useState)(!1),
          W = [];
        'affiliate' !== (null === D || void 0 === D ? void 0 : D.type) &&
          W.push(
            { value: 'direct', label: 'Direct' },
            { value: 'subpartner', label: 'Subpartner' }
          ),
          (0, a.useEffect)(() => {
            var e, l;
            const n = {
              module_type: 'partner',
              listType: 'direct' === R ? 'DIRECT' : 'SUB_PARTNER',
              search: O,
              partner_type: null === F || void 0 === F ? void 0 : F.value,
              type: B,
              country:
                (null === D || void 0 === D || null === (e = D.country) || void 0 === e
                  ? void 0
                  : e._id) &&
                (null === D || void 0 === D || null === (l = D.country) || void 0 === l
                  ? void 0
                  : l._id),
              dispatch: T,
            };
            T((0, y.wx)(n));
          }, [T, O, null === F || void 0 === F ? void 0 : F.value, B, D, R]);
        const q = { setSearchText: E, setSelectedPartnerType: z, setSort: N, sortTab: R },
          H = (0, t.map)(null === I || void 0 === I ? void 0 : I.partners, (e, l) => ({
            ...e,
            sl: l,
            name: e.name,
            email: null === e || void 0 === e ? void 0 : e.email,
            partner_code: e.partner_code,
            phone: e.phone,
            qualification: null === e || void 0 === e ? void 0 : e.qualification,
            type: null === e || void 0 === e ? void 0 : e.type,
          }));
        return (0, U.jsxs)(U.Fragment, {
          children: [
            $ &&
              (0, U.jsx)(C.A, {
                setOpen: M,
                open: $,
                handleClose: () =>
                  (() => {
                    M(!1);
                    const e = { limit: sessionStorage.getItem('rowsPerPage_partner'), dispatch: T };
                    T((0, f.g9)(e));
                  })(),
              }),
            (0, U.jsx)(j.t, { title: 'Partners' }),
            (0, U.jsxs)(c.A, {
              maxWidth: !l.themeStretch && 'xl',
              children: [
                (0, U.jsx)(P.A, {
                  heading: 'Partners',
                  links: [{ name: 'Dashboard', href: g.f.dashboard.root }, { name: 'Partners' }],
                  action: (0, U.jsxs)(u.A, {
                    direction: 'row',
                    spacing: 1,
                    pr: 1,
                    children: [
                      I &&
                        (null === I || void 0 === I ? void 0 : I.partners) &&
                        (null === I || void 0 === I || null === (e = I.partners) || void 0 === e
                          ? void 0
                          : e.length) > 0 &&
                        (0, U.jsx)(d.A, {
                          sx: {
                            borderRadius: '8px',
                            padding: '6px 16px',
                            fontSize: '14px',
                            backgroundColor: '#fda92d',
                            ':hover': { backgroundColor: '#B66816' },
                          },
                          children: (0, U.jsxs)(i.CSVLink, {
                            data: H,
                            headers: [
                              { label: 'sl', key: 'sl' },
                              { label: 'Name', key: 'name' },
                              { label: 'Email', key: 'email' },
                              { label: 'Partner_code', key: 'partner_code' },
                              { label: 'Phone', key: 'phone' },
                              { label: 'Qualification', key: 'qualification' },
                              { label: 'Type', key: 'type' },
                            ],
                            filename: 'Partner-List.csv',
                            style: {
                              textDecoration: 'none',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                            },
                            children: [
                              (0, U.jsx)(x.A, { sx: { marginRight: '5px' } }),
                              ' Download (',
                              null === I || void 0 === I ? void 0 : I.partners.length,
                              ')',
                            ],
                          }),
                        }),
                      'sub_head' !== (null === D || void 0 === D ? void 0 : D.type) &&
                        (0, U.jsx)(d.A, {
                          onClick: () => M(!0),
                          variant: 'contained',
                          startIcon: (0, U.jsx)(m.A, { icon: 'eva:plus-fill' }),
                          children: 'New Partner',
                        }),
                    ],
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, U.jsxs)(s.A, {
                  children: [
                    'affiliate' !== (null === D || void 0 === D ? void 0 : D.type) &&
                      (0, U.jsx)(p.A, {
                        value: R,
                        onChange: (e, l) => L(l),
                        sx: {
                          px: 2.5,
                          boxShadow: `inset 0 -2px 0 0 ${(0, h.X4)(n.palette.grey[500], 0.08)}`,
                        },
                        children:
                          null === W || void 0 === W
                            ? void 0
                            : W.map((e) =>
                                (0, U.jsx)(
                                  v.A,
                                  { value: e.value, label: e.label, iconPosition: 'end' },
                                  e.value
                                )
                              ),
                      }),
                    'direct' === R
                      ? (0, U.jsx)(ee, { filterData: q })
                      : (0, U.jsx)(le, { filterData: q }),
                  ],
                }),
              ],
            }),
            (0, U.jsx)(_.T, {
              open: k.value,
              onClose: k.onFalse,
              title: 'Delete',
              content: (0, U.jsxs)(U.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, U.jsxs)('strong', { children: [' ', w.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, U.jsx)(d.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  k.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
    },
    89665: (e, l, n) => {
      n.d(l, { A: () => u });
      var t = n(84882),
        i = n(68738),
        r = n(39652),
        a = n(1273),
        o = n(58093),
        s = n(96446),
        d = n(70579);
      const c = {
        border: 0,
        margin: -1,
        padding: 0,
        width: '1px',
        height: '1px',
        overflow: 'hidden',
        position: 'absolute',
        whiteSpace: 'nowrap',
        clip: 'rect(0 0 0 0)',
      };
      function u(e) {
        let {
          order: l,
          orderBy: n,
          rowCount: u,
          headLabel: p,
          numSelected: h,
          onRequestSort: v,
          onSelectAllClick: x,
          isCheckBox: g,
        } = e;
        const A = () => {
          console.warn('sort off');
        };
        return (0, d.jsx)(t.A, {
          children: (0, d.jsxs)(i.A, {
            children: [
              g &&
                (0, d.jsx)(r.A, {
                  padding: 'checkbox',
                  children: (0, d.jsx)(a.A, {
                    indeterminate: h > 0 && h < u,
                    checked: u > 0 && h === u,
                    onChange: x,
                  }),
                }),
              p.map((e) => {
                return (0, d.jsx)(
                  r.A,
                  {
                    align: e.alignRight ? 'right' : 'left',
                    sortDirection: n === e._id && l,
                    children: (0, d.jsxs)(o.A, {
                      hideSortIcon: !0,
                      active: n === e._id,
                      direction: n === e._id ? l : 'asc',
                      onClick:
                        null !== e && void 0 !== e && e.isSortOff
                          ? A
                          : ((t = e._id),
                            (e) => {
                              v(e, t);
                            }),
                      children: [
                        e.label,
                        n === e._id
                          ? (0, d.jsx)(s.A, {
                              sx: { ...c },
                              children: 'desc' === l ? 'sorted descending' : 'sorted ascending',
                            })
                          : null,
                      ],
                    }),
                  },
                  e._id
                );
                var t;
              }),
            ],
          }),
        });
      }
    },
  },
]);
//# sourceMappingURL=4256.aa19ed10.chunk.js.map
