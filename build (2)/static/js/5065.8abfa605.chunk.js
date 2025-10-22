'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [5065],
  {
    65065: (e, l, t) => {
      t.r(l), t.d(l, { default: () => Z });
      var n = t(53536),
        i = t(73216),
        a = t(65043),
        o = t(79456),
        r = t(47260),
        s = t(26240),
        d = t(74600),
        u = t(94496),
        c = t(49633),
        v = t(12110),
        p = t(29013),
        h = t(90310),
        x = t(40360),
        g = t(79650),
        m = t(71806),
        A = t(73460),
        y = t(68738),
        b = t(39652),
        j = t(8555),
        f = t(97334),
        w = t(26487),
        C = t(77739),
        P = t(71716),
        S = t(41020),
        _ = t(94814),
        k = t(30743),
        T = t(77804),
        I = t(7805),
        D = t(68903),
        L = t(45376),
        O = t(96446),
        E = t(67784),
        R = t(51787),
        z = t(8108),
        H = t(71108),
        B = t(55),
        $ = t(57151),
        V = t(22227),
        W = t(70579);
      function F(e) {
        let {
          searchValue: l,
          selectedPartnerType: t,
          setSelectedPartnerType: n,
          onSearch: i,
          selectedCountry: r,
          setSelectedCountry: s,
          selectedState: c,
          setSelectedState: v,
          selectedDistrict: p,
          setSelectedDistrict: h,
          selectedTaluk: x,
          setSelectedTaluk: g,
          sortType: m,
          setPage: A,
        } = e;
        const y = (0, o.wA)(),
          {
            countryList: b,
            stateList: j,
            districtList: f,
            talukList: w,
            partnerType: C,
          } = (0, o.d4)((e) => ({
            loading: e.taluk.loading,
            countryList: e.country.country,
            stateList: e.state.stateList,
            districtList: e.district.district,
            talukList: e.taluk.taluk,
            partnerType: e.partnerType.partnerType,
          })),
          [P, S] = (0, a.useState)(''),
          [_, k] = (0, a.useState)(''),
          [I, F] = (0, a.useState)(''),
          [N, q] = (0, a.useState)(''),
          [M, J] = (0, a.useState)('');
        (0, a.useEffect)(() => {
          const e = { page: 1, search: P, dispatch: y, limit: 10 };
          y((0, B.Up)(e));
        }, [y, P]);
        const Y = [
            { label: 'All', value: '' },
            ...(b.countries || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          K = (e) => {
            S(e.target.value);
          };
        (0, a.useEffect)(() => {
          const e = {
            page: 1,
            search: _,
            country: null === r || void 0 === r ? void 0 : r.value,
            dispatch: y,
            limit: 10,
          };
          y((0, z.Jd)(e));
        }, [y, null === r || void 0 === r ? void 0 : r.value, _]);
        const Q = [
            { label: 'All', value: '' },
            ...(j.states || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          U = (e) => {
            k(e.target.value);
          };
        (0, a.useEffect)(() => {
          const e = {
            page: 1,
            search: I,
            state: null === c || void 0 === c ? void 0 : c.value,
            dispatch: y,
            limit: 10,
          };
          y((0, $.If)(e));
        }, [y, c.value, I]);
        const X = [
            { label: 'All', value: '' },
            ...(f.districts || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          Z = (e) => {
            F(e.target.value);
          };
        (0, a.useEffect)(() => {
          const e = {
            page: 1,
            search: N,
            district: null === p || void 0 === p ? void 0 : p.value,
            dispatch: y,
            limit: 10,
          };
          y((0, H.bs)(e));
        }, [y, c.value, I, N, null === p || void 0 === p ? void 0 : p.value]);
        const G = [
            { label: 'All', value: '' },
            ...(w.taluks || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          ee = (e) => {
            q(e.target.value);
          };
        (0, a.useEffect)(() => {
          if ('sub_head' === m) {
            const e = { page: '', search: M, dispatch: y, limit: 10 };
            y((0, V.sN)(e));
          }
        }, [y, M, m]);
        const le = [
            { label: 'All', value: '' },
            ...(C.partnerTypes || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          te = (e) => {
            J(e.target.value);
          };
        return (0, W.jsxs)(D.Ay, {
          container: !0,
          item: !0,
          spacing: 2,
          children: [
            'sub_head' === m &&
              (0, W.jsxs)(d.A, {
                direction: 'row',
                spacing: 2,
                px: 2,
                mb: 2,
                alignItems: 'center',
                width: '100%',
                children: [
                  (0, W.jsx)(u.A, {
                    variant: 'body2',
                    sx: { fontWeight: 400 },
                    children: 'Filter',
                  }),
                  (0, W.jsx)(L.A, {
                    id: 'partnerType-select-demo',
                    options: le,
                    autoHighlight: !0,
                    getOptionLabel: (e) => e.label,
                    onChange: (e, l) => {
                      n(l || ''), A();
                    },
                    renderOption: (e, l) =>
                      (0, W.jsx)(O.A, {
                        component: 'li',
                        sx: { '& > img': { mr: 2, flexShrink: 0 } },
                        ...e,
                        children: l.label,
                      }),
                    sx: { width: '25%' },
                    renderInput: (e) =>
                      (0, W.jsx)(E.A, {
                        ...e,
                        label: 'Partner Type',
                        onChange: te,
                        inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                      }),
                  }),
                ],
              }),
            (0, W.jsxs)(d.A, {
              direction: 'row',
              spacing: 2,
              px: 2,
              alignItems: 'center',
              width: '100%',
              flexWrap: 'wrap',
              children: [
                (0, W.jsx)(E.A, {
                  sx: { width: { xs: '100%', sm: '100%', md: '25%' } },
                  placeholder: 'Search',
                  value: l,
                  onChange: (e) => {
                    return (l = e.target.value), i(l), void A();
                    var l;
                  },
                  InputProps: {
                    startAdornment: (0, W.jsx)(R.A, {
                      position: 'start',
                      children: (0, W.jsx)(T.A, {
                        icon: 'eva:search-fill',
                        sx: { color: 'text.disabled', width: 20, height: 20 },
                      }),
                    }),
                  },
                }),
                (0, W.jsx)(L.A, {
                  id: 'country-select-demo',
                  options: Y,
                  autoHighlight: !0,
                  getOptionLabel: (e) => e.label,
                  onChange: (e, l) => {
                    s(l || ''), A();
                  },
                  renderOption: (e, l) =>
                    (0, W.jsx)(O.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: l.label,
                    }),
                  sx: { width: { xs: '100%', sm: '100%', md: '18%' } },
                  renderInput: (e) =>
                    (0, W.jsx)(E.A, {
                      ...e,
                      label: 'Country',
                      onChange: K,
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
                (0, W.jsx)(L.A, {
                  id: 'state-select-demo',
                  options: Q,
                  autoHighlight: !0,
                  getOptionLabel: (e) => e.label,
                  onChange: (e, l) => {
                    v(l || ''), A();
                  },
                  renderOption: (e, l) =>
                    (0, W.jsx)(O.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: l.label,
                    }),
                  sx: { width: { xs: '100%', sm: '100%', md: '18%' } },
                  renderInput: (e) =>
                    (0, W.jsx)(E.A, {
                      ...e,
                      label: 'State',
                      onChange: U,
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
                (0, W.jsx)(L.A, {
                  id: 'district-select-demo',
                  options: X,
                  autoHighlight: !0,
                  getOptionLabel: (e) => e.label,
                  onChange: (e, l) => {
                    h(l || ''), A();
                  },
                  renderOption: (e, l) =>
                    (0, W.jsx)(O.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: l.label,
                    }),
                  sx: { width: { xs: '100%', sm: '100%', md: '16%' } },
                  renderInput: (e) =>
                    (0, W.jsx)(E.A, {
                      ...e,
                      label: 'District',
                      onChange: Z,
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
                (0, W.jsx)(L.A, {
                  id: 'taluk-select-demo',
                  options: G,
                  autoHighlight: !0,
                  getOptionLabel: (e) => e.label,
                  onChange: (e, l) => {
                    g(l || ''), A();
                  },
                  renderOption: (e, l) =>
                    (0, W.jsx)(O.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: l.label,
                    }),
                  sx: { width: { xs: '100%', sm: '100%', md: '16%' } },
                  renderInput: (e) =>
                    (0, W.jsx)(E.A, {
                      ...e,
                      label: 'Taluk',
                      onChange: ee,
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
              ],
            }),
          ],
        });
      }
      var N = t(62378),
        q = t(36631),
        M = t(22590),
        J = t(69805),
        Y = t(75618),
        K = t(39243),
        Q = t(16236),
        U = t(50402),
        X = t(2934);
      function Z() {
        var e, l, t, D, L, O, E, R;
        const z = (0, o.wA)(),
          H = (0, i.Zp)(),
          B = (0, I.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          { isDetailsReadAllowed: $, isCreateAllowed: V, isDeleteAllowed: Z } = (0, J.J)('PARTNER'),
          G = (0, s.A)(),
          {
            loading: ee,
            partnersList: le,
            ExcelData: te,
          } = (0, o.d4)((e) => ({
            loading: e.partner.loading,
            partnersList: e.partner.partner,
            ExcelData: e.excel.ExcelData,
          })),
          [ne, ie] = (0, a.useState)(''),
          [ae, oe] = (0, a.useState)(''),
          [re, se] = (0, a.useState)(''),
          [de, ue] = (0, a.useState)(''),
          [ce, ve] = (0, a.useState)(''),
          [pe, he] = (0, a.useState)(),
          [xe, ge] = (0, a.useState)(null),
          [me, Ae] = (0, a.useState)({ _id: '', name: '' }),
          [ye, be] = (0, a.useState)(!1),
          [je, fe] = (0, a.useState)(!1),
          [we, Ce] = (0, a.useState)(''),
          [Pe, Se] = (0, a.useState)(0),
          [_e, ke] = (0, a.useState)(''),
          Te = null === le || void 0 === le ? void 0 : le.total,
          Ie = 'admin-partner',
          De = sessionStorage.getItem(`rowsPerPage_${Ie}`),
          Le = [
            { _id: 'name', label: 'name', alignRight: !1 },
            { _id: 'contact', label: 'Contact', alignRight: !1 },
            { _id: 'type', label: 'Type', alignRight: !1 },
            { _id: 'head_partner', label: 'Head Partner', alignRight: !1 },
            { _id: 'country', label: 'country', alignRight: !1 },
            { _id: '', label: 'Action', alignRight: !1 },
          ];
        'sub_head' === ce &&
          Le.splice(2, 0, { _id: 'partner_type', label: 'Partner Type', alignRight: !1 });
        const Oe = !(
          null !== le &&
          void 0 !== le &&
          null !== (e = le.partners) &&
          void 0 !== e &&
          e.length
        );
        (0, a.useEffect)(() => {
          const e = {
            page: Pe + 1,
            search: we,
            dispatch: z,
            limit: De || B.rowsPerPage,
            type: ce,
            partner_type: null === pe || void 0 === pe ? void 0 : pe.value,
            country: null === ne || void 0 === ne ? void 0 : ne.value,
            state: null === ae || void 0 === ae ? void 0 : ae.value,
            district: null === re || void 0 === re ? void 0 : re.value,
            taluk: null === de || void 0 === de ? void 0 : de.value,
          };
          z((0, K.g9)(e));
        }, [
          z,
          Pe,
          _e,
          we,
          De,
          null === ne || void 0 === ne ? void 0 : ne.value,
          null === pe || void 0 === pe ? void 0 : pe.value,
          ce,
          null === ae || void 0 === ae ? void 0 : ae.value,
          null === re || void 0 === re ? void 0 : re.value,
          null === de || void 0 === de ? void 0 : de.value,
          B.rowsPerPage,
        ]);
        const Ee = () => {
            ge(null);
          },
          Re = () => {
            fe(!1);
          },
          ze = Pe > 0 ? Math.max(0, (1 + Pe) * _e - Te) : 0,
          He = (e, l) => {
            Ae({ _id: e, name: l }), Ee(), fe(!0);
          },
          Be = (e) => {
            H(M.f.dashboard.partner_view(e), { state: e });
          },
          $e = [
            {
              label: 'All',
              value: '',
              color: 'default',
              count:
                null === le || void 0 === le || null === (l = le.partnerTypeCounts) || void 0 === l
                  ? void 0
                  : l.AllPartnerCount,
            },
            {
              label: 'Partners',
              value: 'country_head',
              color: 'warning',
              count:
                null === le || void 0 === le || null === (t = le.partnerTypeCounts) || void 0 === t
                  ? void 0
                  : t.countryHeadPartnerCount,
            },
            {
              label: 'Sub Partners',
              value: 'sub_head',
              color: 'warning',
              count:
                null === le || void 0 === le || null === (D = le.partnerTypeCounts) || void 0 === D
                  ? void 0
                  : D.subHeadPartnerCount,
            },
            {
              label: 'Company Promoter',
              value: 'affiliate',
              color: 'warning',
              count:
                null === le || void 0 === le || null === (L = le.partnerTypeCounts) || void 0 === L
                  ? void 0
                  : L.affiliatePartnerCount,
            },
            {
              label: 'Learning Centers',
              value: 'franchise',
              color: 'warning',
              count:
                null === le || void 0 === le || null === (O = le.partnerTypeCounts) || void 0 === O
                  ? void 0
                  : O.franchisePartnerCount,
            },
          ];
        (0, a.useEffect)(() => {
          const e = {
            module_type: 'partner',
            search: we,
            partner_type: null === pe || void 0 === pe ? void 0 : pe.value,
            type: ce,
            country: null === ne || void 0 === ne ? void 0 : ne.value,
            stateId: null === ae || void 0 === ae ? void 0 : ae.value,
            districtId: null === re || void 0 === re ? void 0 : re.value,
            talukId: null === de || void 0 === de ? void 0 : de.value,
            dispatch: z,
          };
          z((0, Y.yC)(e));
        }, [
          z,
          we,
          null === ne || void 0 === ne ? void 0 : ne.value,
          null === re || void 0 === re ? void 0 : re.value,
          null === pe || void 0 === pe ? void 0 : pe.value,
          null === ae || void 0 === ae ? void 0 : ae.value,
          null === de || void 0 === de ? void 0 : de.value,
          ce,
        ]);
        const Ve = (0, n.map)(null === te || void 0 === te ? void 0 : te.partners, (e, l) => {
          var t;
          return {
            ...e,
            sl: l,
            name: e.name,
            email: null === e || void 0 === e ? void 0 : e.email,
            partner_code: e.partner_code,
            phone: e.phone,
            qualification: null === e || void 0 === e ? void 0 : e.qualification,
            type: null === e || void 0 === e ? void 0 : e.type,
            country:
              null === e || void 0 === e || null === (t = e.country) || void 0 === t
                ? void 0
                : t.name,
          };
        });
        return (0, W.jsxs)(W.Fragment, {
          children: [
            (0, W.jsx)(k.t, { title: 'Partners' }),
            ye &&
              (0, W.jsx)(X.A, {
                setOpen: be,
                open: ye,
                identifier: Ie,
                handleClose: () =>
                  (() => {
                    be(!1);
                    const e = {
                      page: Pe + 1,
                      search: we,
                      dispatch: z,
                      limit: De || B.rowsPerPage,
                      type: ce,
                      partner_type: null === pe || void 0 === pe ? void 0 : pe.value,
                      country: null === ne || void 0 === ne ? void 0 : ne.value,
                      state: null === ae || void 0 === ae ? void 0 : ae.value,
                      district: null === re || void 0 === re ? void 0 : re.value,
                      taluk: null === de || void 0 === de ? void 0 : de.value,
                    };
                    z((0, K.g9)(e));
                  })(),
              }),
            (0, W.jsx)(U.A, {
              onConfirmClick: () => {
                const e = {
                  dispatch: z,
                  partnerId: null === me || void 0 === me ? void 0 : me._id,
                  handleCloseDeleteDialog: Re,
                };
                z((0, K.wH)(e));
              },
              setOpen: fe,
              onClose: Re,
              open: je,
              item: [me.name],
              title: 'Partner',
            }),
            (0, W.jsxs)(d.A, {
              direction: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 5,
              children: [
                (0, W.jsx)(u.A, {
                  variant: 'h4',
                  gutterBottom: !0,
                  sx: { marginBottom: '0px' },
                  children: 'Partners',
                }),
                (0, W.jsxs)(d.A, {
                  flexDirection: 'row',
                  alignItems: 'center',
                  spacing: 2,
                  children: [
                    (0, W.jsx)(d.A, {
                      flexDirection: 'row',
                      justifyContent: 'flex-end',
                      alignItems: 'center',
                      children:
                        te &&
                        (null === te || void 0 === te ? void 0 : te.partners) &&
                        (null === te || void 0 === te || null === (E = te.partners) || void 0 === E
                          ? void 0
                          : E.length) > 0 &&
                        (0, W.jsx)(c.A, {
                          sx: {
                            borderRadius: '8px',
                            padding: '6px 16px',
                            fontSize: '14px',
                            backgroundColor: '#fda92d',
                            ':hover': { backgroundColor: '#B66816' },
                          },
                          children: (0, W.jsxs)(N.CSVLink, {
                            data: Ve,
                            headers: [
                              { label: 'sl', key: 'sl' },
                              { label: 'Name', key: 'name' },
                              { label: 'Email', key: 'email' },
                              { label: 'Partner_code', key: 'partner_code' },
                              { label: 'Phone', key: 'phone' },
                              { label: 'Qualification', key: 'qualification' },
                              { label: 'Type', key: 'type' },
                              { label: 'Country', key: 'country' },
                            ],
                            filename: 'Partner-List.csv',
                            style: {
                              textDecoration: 'none',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                            },
                            children: [
                              (0, W.jsx)(q.A, { sx: { marginRight: '5px' } }),
                              ' Download (',
                              null === te || void 0 === te ? void 0 : te.partners.length,
                              ')',
                            ],
                          }),
                        }),
                    }),
                    V &&
                      (0, W.jsx)(c.A, {
                        onClick: () => be(!0),
                        variant: 'contained',
                        startIcon: (0, W.jsx)(T.A, { icon: 'eva:plus-fill' }),
                        children: 'New Partner',
                      }),
                  ],
                }),
              ],
            }),
            (0, W.jsxs)(v.A, {
              children: [
                (0, W.jsx)(p.A, {
                  value: ce,
                  onChange: (e, l) => {
                    ve(l);
                  },
                  sx: {
                    px: 2,
                    boxShadow: `inset 0 -2px 0 0 ${(0, h.X4)(G.palette.grey[500], 0.08)}`,
                  },
                  children:
                    null === $e || void 0 === $e
                      ? void 0
                      : $e.map((e) =>
                          (0, W.jsx)(
                            x.A,
                            {
                              value: e.value,
                              label: e.label,
                              iconPosition: 'end',
                              icon: (0, W.jsx)(Q.A, {
                                variant: 'all' === e.value || e.value === ce ? 'filled' : 'soft',
                                color: e.color,
                                children: e.count,
                              }),
                            },
                            e.value
                          )
                        ),
                }),
                (0, W.jsx)(d.A, {
                  direction: 'row',
                  spacing: 2,
                  p: 2,
                  mt: 2,
                  children: (0, W.jsx)(F, {
                    searchValue: we,
                    selectedPartnerType: pe,
                    setSelectedPartnerType: he,
                    onSearch: Ce,
                    selectedCountry: ne,
                    setSelectedCountry: ie,
                    selectedState: ae,
                    setSelectedState: oe,
                    selectedDistrict: re,
                    setSelectedDistrict: se,
                    selectedTaluk: de,
                    setSelectedTaluk: ue,
                    sortType: ce,
                    setPage: () => {
                      Se(0);
                    },
                  }),
                }),
                (0, W.jsx)(g.A, {
                  sx: { minWidth: 800 },
                  children: (0, W.jsxs)(m.A, {
                    children: [
                      ee
                        ? (0, W.jsx)(A.A, {
                            children: (0, W.jsx)(y.A, {
                              children: (0, W.jsxs)(b.A, {
                                align: 'center',
                                colSpan: 12,
                                sx: { py: 3 },
                                children: [
                                  (0, W.jsx)(j.A, {
                                    sx: { textAlign: 'center' },
                                    children: (0, W.jsx)(f.A, { color: 'warning' }),
                                  }),
                                  (null === we || void 0 === we ? void 0 : we.length) > 0 &&
                                    (0, W.jsx)(u.A, {
                                      variant: 'body2',
                                      children: 'Try checking for typos or using complete words.',
                                    }),
                                ],
                              }),
                            }),
                          })
                        : (0, W.jsxs)(W.Fragment, {
                            children: [
                              (0, W.jsx)(I.er, {
                                order: B.order,
                                orderBy: B.orderBy,
                                headLabel: Le,
                                onSort: B.onSort,
                              }),
                              (0, W.jsxs)(A.A, {
                                children: [
                                  null === le ||
                                  void 0 === le ||
                                  null === (R = le.partners) ||
                                  void 0 === R
                                    ? void 0
                                    : R.map((e) => {
                                        const {
                                            _id: l,
                                            name: t,
                                            type: n,
                                            head_partner: i,
                                            phone: a,
                                            email: o,
                                            partner_type: s,
                                            country: c,
                                            other_country: v,
                                            country_code: p,
                                          } = e,
                                          h =
                                            null !== p && void 0 !== p && p.startsWith('+')
                                              ? null === p || void 0 === p
                                                ? void 0
                                                : p.slice(1)
                                              : `${p}`,
                                          x = p ? `+${h} ${a}` : a;
                                        return (0, W.jsxs)(
                                          y.A,
                                          {
                                            hover: !0,
                                            tabIndex: -1,
                                            role: 'checkbox',
                                            children: [
                                              (0, W.jsx)(b.A, {
                                                align: 'left',
                                                children: (0, W.jsx)(d.A, {
                                                  direction: 'row',
                                                  alignItems: 'center',
                                                  spacing: 2,
                                                  sx: { cursor: 'pointer' },
                                                  onClick: () => Be(l),
                                                  children: t,
                                                }),
                                              }),
                                              (0, W.jsxs)(b.A, {
                                                align: 'left',
                                                children: [
                                                  (0, W.jsx)(u.A, { children: a ? x : '------' }),
                                                  (0, W.jsx)(u.A, {
                                                    sx: { color: '#919EAB' },
                                                    children: o,
                                                  }),
                                                ],
                                              }),
                                              ' ',
                                              'sub_head' === n &&
                                                '' !== ce &&
                                                (0, W.jsx)(b.A, {
                                                  children:
                                                    (null === s || void 0 === s
                                                      ? void 0
                                                      : s.title) || '------',
                                                }),
                                              (0, W.jsxs)(b.A, {
                                                align: 'left',
                                                sx: { textTransform: 'capitalize' },
                                                children: [
                                                  'country_head' === n &&
                                                    (0, W.jsx)(w.A, {
                                                      label: 'Partner',
                                                      color: 'warning',
                                                      size: 'small',
                                                    }),
                                                  'sub_head' === n &&
                                                    (0, W.jsx)(w.A, {
                                                      label: 'Sub Partner',
                                                      color: 'warning',
                                                      size: 'small',
                                                    }),
                                                  'affiliate' === n &&
                                                    (0, W.jsx)(w.A, {
                                                      label: 'Company Promoter',
                                                      color: 'warning',
                                                      size: 'small',
                                                    }),
                                                  'country_head' !== n &&
                                                    'sub_head' !== n &&
                                                    'affiliate' !== n &&
                                                    (0, W.jsx)(w.A, {
                                                      label:
                                                        null === n || void 0 === n
                                                          ? void 0
                                                          : n.replace('_', ' '),
                                                      color: 'warning',
                                                      size: 'small',
                                                    }),
                                                ],
                                              }),
                                              (0, W.jsx)(b.A, {
                                                align: 'left',
                                                children:
                                                  (null === i || void 0 === i ? void 0 : i.name) ||
                                                  '---',
                                              }),
                                              (0, W.jsx)(b.A, {
                                                align: 'left',
                                                children:
                                                  (null === c || void 0 === c ? void 0 : c.name) ||
                                                  v,
                                              }),
                                              (0, W.jsx)(b.A, {
                                                align: 'left',
                                                children: (0, W.jsxs)(d.A, {
                                                  direction: 'row',
                                                  children: [
                                                    (0, W.jsx)(C.A, {
                                                      title: $
                                                        ? 'View Details'
                                                        : "You don't have permission",
                                                      children: (0, W.jsx)('span', {
                                                        children: (0, W.jsx)(P.A, {
                                                          disabled: !$,
                                                          size: 'large',
                                                          color: 'inherit',
                                                          onClick: () => Be(l),
                                                          children: (0, W.jsx)(r.A, {
                                                            titleAccess: 'View Details',
                                                          }),
                                                        }),
                                                      }),
                                                    }),
                                                    (0, W.jsx)(C.A, {
                                                      title: Z
                                                        ? 'Delete'
                                                        : "You don't have permission",
                                                      children: (0, W.jsx)('span', {
                                                        children: (0, W.jsx)(P.A, {
                                                          disabled: !Z,
                                                          size: 'large',
                                                          color: 'error',
                                                          onClick: () =>
                                                            He(
                                                              null === e || void 0 === e
                                                                ? void 0
                                                                : e._id,
                                                              null === e || void 0 === e
                                                                ? void 0
                                                                : e.name
                                                            ),
                                                          children: (0, W.jsx)(T.A, {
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
                                          `${l}-staff-table`
                                        );
                                      }),
                                  ze > 0 &&
                                    (0, W.jsx)(y.A, {
                                      style: { height: 53 * ze },
                                      children: (0, W.jsx)(b.A, { colSpan: 6 }),
                                    }),
                                ],
                              }),
                            ],
                          }),
                      (0, W.jsx)(I.Sm, { notFound: Oe }),
                    ],
                  }),
                }),
                (0, W.jsx)(I.We, {
                  rowsPerPageOptions: [1, 5, 10, 25],
                  count: Te,
                  page: Pe,
                  onPageChange: (e, l) => {
                    Se(l);
                  },
                  onRowsPerPageChange: (e) => {
                    Se(0), ke(parseInt(e.target.value, 10));
                  },
                  identifier: Ie,
                }),
              ],
            }),
            (0, W.jsxs)(S.Ay, {
              open: Boolean(xe),
              anchorEl: xe,
              onClose: Ee,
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
                (0, W.jsxs)(_.A, {
                  onClick: () => Be(null),
                  children: [(0, W.jsx)(T.A, { icon: 'eva:edit-fill', sx: { mr: 2 } }), 'Edit'],
                }),
                (0, W.jsxs)(_.A, {
                  onClick: He,
                  sx: { color: 'error.main' },
                  children: [
                    (0, W.jsx)(T.A, { icon: 'eva:trash-2-outline', sx: { mr: 2 } }),
                    'Delete',
                  ],
                }),
              ],
            }),
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=5065.8abfa605.chunk.js.map
