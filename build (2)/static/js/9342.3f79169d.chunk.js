'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [9342],
  {
    79342: (e, l, i) => {
      i.r(l), i.d(l, { default: () => xe });
      var n = i(79456),
        o = i(65043),
        s = i(12110),
        t = i(71806),
        r = i(74600),
        a = i(49633),
        d = i(77739),
        c = i(19252),
        u = i(73460),
        m = i(71716),
        x = i(26240),
        h = i(90310),
        v = i(79650),
        p = i(67132),
        g = i(22590),
        j = i(59229),
        b = i(16236),
        A = i(29013),
        f = i(40360),
        w = i(68738),
        S = i(39652),
        C = i(8555),
        y = i(97334),
        P = i(30743),
        _ = i(53467),
        k = i(77804),
        R = i(69600),
        I = i(94857),
        D = i(70074),
        z = i(29070),
        E = i(83858),
        M = i(7805),
        F = i(94496),
        W = i(19042),
        N = i(86994),
        L = i(70579);
      function T(e) {
        let {
          row: l,
          selected: i,
          handleEditClick: n,
          index: o,
          page: s,
          rowsPerPage: t,
          sort: a,
          onChangeStatus: d,
        } = e;
        const { name: c, _id: u, is_active: x, phone: h, country_code: v, member_role: p } = l;
        return (0, L.jsxs)(w.A, {
          hover: !0,
          selected: i,
          children: [
            (0, L.jsx)(S.A, {
              children: (0, L.jsx)(F.A, {
                sx: { textTransform: 'capitalize', marginLeft: '5px' },
                variant: 'caption',
                children: (s - 1) * t + o + 1,
              }),
            }),
            (0, L.jsx)(S.A, {
              sx: {
                maxWidth: '200px',
                minWidth: '150px',
                wordWrap: 'break-word',
                whiteSpace: 'normal',
                pr: 2,
              },
              children: (0, L.jsx)(N.A, {
                line: 2,
                children: (0, L.jsx)(F.A, { variant: 'caption', children: c || '--' }),
              }),
            }),
            (0, L.jsx)(S.A, {
              sx: { whiteSpace: 'nowrap' },
              children: h ? `+${v || ''}-${h}` : '---',
            }),
            (0, L.jsx)(S.A, {
              sx: { whiteSpace: 'nowrap' },
              children: (null === p || void 0 === p ? void 0 : p.title) || '---',
            }),
            (0, L.jsx)(S.A, {
              children: (0, L.jsxs)(r.A, {
                direction: 'row',
                alignItems: 'center',
                children: [
                  (0, L.jsx)(W.A, {
                    color: 'success',
                    checked: x,
                    onChange: (e) => d(u, e.target.checked),
                  }),
                  ' ',
                  (0, L.jsx)(F.A, { variant: 'caption', children: 'Active' }),
                ],
              }),
            }),
            (0, L.jsx)(S.A, {
              align: 'left',
              sx: { px: 1 },
              children: (0, L.jsx)(m.A, {
                onClick: () => n(l),
                sx: { color: 'gray', ml: 1 },
                children: (0, L.jsx)(k.A, { icon: 'solar:pen-bold' }),
              }),
            }),
          ],
        });
      }
      var q = i(80899),
        O = i(24858),
        V = i(18403),
        U = i(38246),
        Y = i(67500),
        $ = i(74802),
        B = i(30344),
        G = i(83462),
        K = i(4219),
        H = i(35316),
        X = i(68903),
        J = i(45376),
        Q = i(96446),
        Z = i(67784),
        ee = i(39336),
        le = i(5393),
        ie = i(15691),
        ne = i(77105),
        oe = i(44221),
        se = i(55900);
      function te(e) {
        let { open: l, setOpen: i, sort: s, isUpdate: t, setOpenMemberId: d } = e;
        const c = (0, x.A)(),
          u = (0, B.A)(c.breakpoints.down('md')),
          [h, v] = (0, o.useState)(null),
          [p, g] = (0, o.useState)(''),
          [j, b] = (0, o.useState)('91'),
          { isMobile: A } = (0, se.Y0)(),
          f = () => {
            i(!1), d({});
          },
          w = (0, n.wA)(),
          {
            loading: S,
            memberRoles: C,
            isEmailValid: y,
          } = (0, n.d4)((e) => ({
            loading: e.member.loading,
            error: e.member.error,
            memberRoles: e.memberRole.memberRoles,
            isEmailValid: e.member.isEmailValid,
          })),
          P = q
            .Ik()
            .shape({
              name: q.Yj().required('Name is required'),
              phone: q.Yj(),
              country_code: q.Yj(),
              email: q.Yj(),
              is_active: q.zM(),
            }),
          k = (0, o.useMemo)(
            () =>
              null !== t && void 0 !== t && t._id
                ? {
                    name: (null === t || void 0 === t ? void 0 : t.name) || '',
                    phone: (null === t || void 0 === t ? void 0 : t.phone) || '',
                    country_code: (null === t || void 0 === t ? void 0 : t.country_code) || '',
                    email: (null === t || void 0 === t ? void 0 : t.email) || '',
                    is_active: (null === t || void 0 === t ? void 0 : t.is_active) || !1,
                    designation: (null === t || void 0 === t ? void 0 : t.designation) || '',
                    address: (null === t || void 0 === t ? void 0 : t.address) || '',
                  }
                : { name: '', phone: '', country_code: '', email: '', is_active: !1 },
            [
              null === t || void 0 === t ? void 0 : t._id,
              null === t || void 0 === t ? void 0 : t.name,
              null === t || void 0 === t ? void 0 : t.phone,
              null === t || void 0 === t ? void 0 : t.country_code,
              null === t || void 0 === t ? void 0 : t.email,
              null === t || void 0 === t ? void 0 : t.is_active,
              null === t || void 0 === t ? void 0 : t.designation,
              null === t || void 0 === t ? void 0 : t.address,
            ]
          ),
          R = (0, O.mN)({ resolver: (0, V.t)(P), defaultValues: k }),
          {
            reset: I,
            handleSubmit: D,
            watch: z,
            formState: { isSubmitting: E },
          } = R;
        (0, o.useEffect)(() => {
          I(k);
        }, [k, I]);
        const M = () => {
            I(k);
          },
          W = D(async (e) => {
            const l = {
                state: {
                  ...e,
                  country_code: j,
                  member_role: null === h || void 0 === h ? void 0 : h.value,
                },
                dispatch: w,
                handleClose: f,
                handleClear: M,
                sort: s,
              },
              i = {
                state: {
                  ...e,
                  country_code: j,
                  member_role: null === h || void 0 === h ? void 0 : h.value,
                },
                memberId: null === t || void 0 === t ? void 0 : t._id,
                sort: s,
                dispatch: w,
                handleClose: f,
                handleClear: M,
              };
            null !== t && void 0 !== t && t._id ? w((0, _.YB)(i)) : w((0, _.bi)(l));
          });
        (0, o.useEffect)(() => {
          const e = setTimeout(() => {
            const e = { page: '', search: p, dispatch: w, limit: 10, sort: 'active' };
            w((0, ie.wL)(e));
          }, 300);
          return () => clearTimeout(e);
        }, [w, p]);
        const N = [
          ...((null === C || void 0 === C ? void 0 : C.memberRoles) || []).map((e) => ({
            label: null === e || void 0 === e ? void 0 : e.title,
            value: null === e || void 0 === e ? void 0 : e._id,
          })),
        ];
        (0, o.useEffect)(() => {
          null !== t && void 0 !== t && t._id && t.member_role
            ? v({ label: t.member_role.title, value: t.member_role._id })
            : v(null);
        }, [t]);
        const T = z('email');
        return (
          (0, o.useEffect)(() => {
            if (T && T !== (null === t || void 0 === t ? void 0 : t.email)) {
              const e = { state: { email: T }, dispatch: w };
              w((0, _.Rn)(e));
            }
          }, [w, T, null === t || void 0 === t ? void 0 : t.email]),
          (0, L.jsx)('div', {
            children: (0, L.jsxs)(G.A, {
              fullScreen: u,
              open: l,
              onClose: f,
              'aria-labelledby': 'responsive-dialog-title',
              children: [
                (0, L.jsx)(m.A, {
                  'aria-label': 'close',
                  onClick: f,
                  sx: { position: 'absolute', top: 0, right: 0, m: 1 },
                  children: (0, L.jsx)($.A, { sx: { fontSize: '20px' } }),
                }),
                (0, L.jsx)(K.A, {
                  id: 'responsive-dialog-title',
                  sx: { pb: 0 },
                  children: null !== t && void 0 !== t && t._id ? 'Update Member' : 'Create Member',
                }),
                (0, L.jsx)(H.A, {
                  sx: { minWidth: '450px' },
                  children: (0, L.jsxs)(ne.Ay, {
                    methods: R,
                    onSubmit: W,
                    children: [
                      (0, L.jsxs)(X.Ay, {
                        container: !0,
                        maxWidth: 'xl',
                        spacing: 2,
                        mt: 0,
                        children: [
                          (0, L.jsx)(X.Ay, {
                            xs: 6,
                            md: 6,
                            item: !0,
                            children: (0, L.jsx)(ne.o3, {
                              name: 'name',
                              required: !0,
                              label: 'Name',
                              type: 'string',
                              placeholder: 'Name',
                              size: 'small',
                            }),
                          }),
                          (0, L.jsxs)(X.Ay, {
                            xs: 6,
                            md: 6,
                            item: !0,
                            children: [
                              (0, L.jsx)(ne.o3, {
                                name: 'email',
                                label: 'Email',
                                type: 'email',
                                required: !0,
                                disabled: null === t || void 0 === t ? void 0 : t._id,
                                placeholder: 'Email',
                                size: 'small',
                              }),
                              (0, L.jsx)(r.A, {
                                sx: {},
                                children:
                                  (null === T || void 0 === T ? void 0 : T.length) >= 6 &&
                                  !(null !== t && void 0 !== t && t._id) &&
                                  (0, L.jsx)(r.A, {
                                    sx: { my: 0.2 },
                                    children:
                                      null !== y && void 0 !== y && y.exists
                                        ? (0, L.jsxs)(F.A, {
                                            variant: 'caption',
                                            pl: 1,
                                            display: 'flex',
                                            alignItems: 'center',
                                            sx: { color: '#B20000' },
                                            gap: 0.5,
                                            pt: 0.2,
                                            fontWeight: 600,
                                            children: [
                                              (0, L.jsx)(le.A, { sx: { fontSize: 15 } }),
                                              'Code is Invalid',
                                            ],
                                          })
                                        : (0, L.jsxs)(F.A, {
                                            variant: 'caption',
                                            pl: 1,
                                            display: 'flex',
                                            alignItems: 'start',
                                            color: 'green',
                                            gap: 0.3,
                                            pt: 0.2,
                                            children: [
                                              (0, L.jsx)(Y.A, { sx: { fontSize: 15 } }),
                                              'Verified',
                                            ],
                                          }),
                                  }),
                              }),
                            ],
                          }),
                          (0, L.jsx)(X.Ay, {
                            item: !0,
                            xs: 6,
                            md: 6,
                            children: (0, L.jsx)(r.A, {
                              spacing: 1.5,
                              className: 'member',
                              children: (0, L.jsx)(J.A, {
                                id: 'memberRole-select-demo',
                                options: N,
                                autoHighlight: !0,
                                size: 'small',
                                required: !0,
                                className: 'small-select',
                                getOptionLabel: (e) => e.label || '',
                                value: h,
                                onChange: (e, l) => {
                                  v(l);
                                },
                                onInputChange: (e, l) => {
                                  g(l);
                                },
                                inputValue: p,
                                renderOption: (e, l) =>
                                  (0, L.jsx)(Q.A, {
                                    component: 'li',
                                    sx: { '& > img': { mr: 2, flexShrink: 0 } },
                                    ...e,
                                    children: null === l || void 0 === l ? void 0 : l.label,
                                  }),
                                renderInput: (e) =>
                                  (0, L.jsx)(Z.A, {
                                    ...e,
                                    label: 'Member Role',
                                    inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                                  }),
                              }),
                            }),
                          }),
                          (0, L.jsx)(X.Ay, {
                            xs: 6,
                            md: 6,
                            item: !0,
                            children: (0, L.jsx)(ne.o3, {
                              name: 'designation',
                              label: 'Designation',
                              type: 'string',
                              placeholder: 'Designation',
                              size: 'small',
                            }),
                          }),
                          (0, L.jsx)(X.Ay, {
                            xs: 12,
                            my: 1,
                            item: !0,
                            children: (0, L.jsx)(ee.A, {}),
                          }),
                          (0, L.jsx)(X.Ay, {
                            item: !0,
                            xs: 12,
                            md: 6,
                            lg: 6,
                            sm: 6,
                            pl: 2,
                            children: (0, L.jsx)(oe.A, {
                              name: 'phone',
                              label: 'Phone Number',
                              required: !0,
                              type: 'number',
                              size: 'small',
                              countryCode: j,
                              setCountryCode: b,
                            }),
                          }),
                          (0, L.jsx)(X.Ay, {
                            item: !0,
                            xs: 12,
                            children: (0, L.jsx)(r.A, {
                              children: (0, L.jsx)(ne.o3, {
                                name: 'address',
                                label: 'Address',
                                type: 'string',
                                placeholder: 'Enter your address',
                                size: 'small',
                                rows: 5,
                                multiline: !0,
                              }),
                            }),
                          }),
                        ],
                      }),
                      (0, L.jsx)(r.A, {
                        sx: {},
                        children: (0, L.jsxs)(r.A, {
                          sx: { mb: A ? 3 : 2, mt: 2, width: '100%', spacing: 2 },
                          flexDirection: 'row',
                          alignItems: 'center',
                          children: [
                            (0, L.jsx)(a.A, {
                              variant: 'outlined',
                              color: 'inherit',
                              size: 'small',
                              sx: { marginLeft: 'auto' },
                              onClick: () => f(),
                              children: 'Cancel',
                            }),
                            (0, L.jsx)(U.A, {
                              type: 'submit',
                              variant: 'contained',
                              size: 'small',
                              loading: E || S,
                              sx: {
                                color: 'white',
                                ml: 2,
                                backgroundColor: '#FDA92D',
                                '&:hover': { backgroundColor: '#e6951e' },
                              },
                              color: 'warning',
                              children: null !== t && void 0 !== t && t._id ? 'Update ' : 'Create ',
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
          })
        );
      }
      var re = i(51787);
      function ae(e) {
        let { onFilters: l, isSearchAvailable: i } = e;
        const n = (0, o.useCallback)(
          (e) => {
            l('name', e.target.value);
          },
          [l]
        );
        return (0, L.jsxs)(r.A, {
          spacing: 2,
          direction: { xs: 'column', md: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          sx: { p: 2.5 },
          children: [
            i &&
              (0, L.jsx)(Z.A, {
                fullWidth: !0,
                onChange: n,
                placeholder: 'Search a Member',
                size: 'small',
                InputProps: {
                  startAdornment: (0, L.jsx)(re.A, {
                    position: 'start',
                    children: (0, L.jsx)(k.A, {
                      icon: 'eva:search-fill',
                      sx: { color: 'text.disabled' },
                    }),
                  }),
                },
                sx: { maxWidth: 250, height: 40 },
              }),
            (0, L.jsx)(r.A, { direction: 'row', alignItems: 'center', spacing: 2 }),
          ],
        });
      }
      var de = i(26487),
        ce = i(67902);
      function ue(e) {
        let { filters: l, onFilters: i, onResetFilters: n, results: o, ...s } = e;
        const t = (e) => {
          i(e);
        };
        return (0, L.jsxs)(r.A, {
          spacing: 1.5,
          ...s,
          children: [
            (0, L.jsxs)(Q.A, {
              sx: { typography: 'body2' },
              children: [
                (0, L.jsx)('strong', { children: o }),
                (0, L.jsx)(Q.A, {
                  component: 'span',
                  sx: { color: 'text.secondary', ml: 0.25 },
                  children: 'results found',
                }),
              ],
            }),
            (0, L.jsxs)(r.A, {
              flexGrow: 1,
              spacing: 1,
              direction: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              children: [
                null === l || void 0 === l
                  ? void 0
                  : l.map((e, l) => {
                      var i, n, o, s;
                      return (0, L.jsxs)(L.Fragment, {
                        children: [
                          (0, L.jsx)(L.Fragment, {
                            children:
                              'string' === typeof e.value &&
                              (0, L.jsx)(
                                me,
                                {
                                  label: `${null === e || void 0 === e ? void 0 : e.title}:`,
                                  children: (0, L.jsx)(de.A, {
                                    size: 'small',
                                    sx: { textTransform: 'capitalize' },
                                    label: null === e || void 0 === e ? void 0 : e.value,
                                    onDelete: () =>
                                      t(null === e || void 0 === e ? void 0 : e.title),
                                  }),
                                },
                                l
                              ),
                          }),
                          'Date' === e.title &&
                            (null === (i = e.value) || void 0 === i ? void 0 : i.from) &&
                            (null === (n = e.value) || void 0 === n ? void 0 : n.to) &&
                            (0, L.jsx)(
                              me,
                              {
                                label: `${e.title}:`,
                                children: (0, L.jsx)(de.A, {
                                  size: 'small',
                                  sx: { textTransform: 'capitalize' },
                                  label: (0, ce.fT)(
                                    null === (o = e.value) || void 0 === o ? void 0 : o.from,
                                    null === (s = e.value) || void 0 === s ? void 0 : s.to
                                  ),
                                  onDelete: () => t(null === e || void 0 === e ? void 0 : e.title),
                                }),
                              },
                              l
                            ),
                        ],
                      });
                    }),
                (0, L.jsx)(a.A, {
                  color: 'error',
                  onClick: () => n('Reset'),
                  startIcon: (0, L.jsx)(k.A, { icon: 'solar:trash-bin-trash-bold' }),
                  children: 'Clear',
                }),
              ],
            }),
          ],
        });
      }
      function me(e) {
        let { label: l, children: i, sx: n, ...o } = e;
        return (0, L.jsxs)(r.A, {
          component: C.A,
          variant: 'outlined',
          spacing: 1,
          direction: 'row',
          sx: { p: 1, borderRadius: 1, overflow: 'hidden', borderStyle: 'dashed', ...n },
          ...o,
          children: [
            (0, L.jsx)(Q.A, { component: 'span', sx: { typography: 'subtitle2' }, children: l }),
            (0, L.jsx)(r.A, { spacing: 1, direction: 'row', flexWrap: 'wrap', children: i }),
          ],
        });
      }
      function xe() {
        var e, l, i, F, W;
        const { enqueueSnackbar: N } = (0, I.dh)(),
          q = (0, n.wA)(),
          O = (0, z.Mp)(),
          V = (0, p.rd)(),
          U = (0, M.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          Y = (0, j.C)(),
          [$, B] = (0, o.useState)(''),
          [G, K] = (0, o.useState)(''),
          { loading: H, membersList: X } = (0, n.d4)((e) => ({
            loading: e.member.loading,
            membersList: e.member.members,
          })),
          J = (0, x.A)(),
          Q = 'member',
          Z = sessionStorage.getItem(`rowsPerPage_${Q}`),
          [ee, le] = (0, o.useState)(!1),
          [ie, ne] = (0, o.useState)({}),
          [oe, se] = (0, o.useState)(),
          [re, de] = (0, o.useState)({ from: '', to: '' }),
          [ce, me] = (0, o.useState)('all'),
          [xe, he] = (0, o.useState)([]),
          ve = null === X || void 0 === X ? void 0 : X.total,
          pe = [
            { id: '', label: 'No.' },
            { id: 'name', label: 'Name' },
            { id: 'phone', label: 'Phone' },
            { id: 'memberRole', label: 'Member Role' },
            { id: 'status', label: 'Status' },
            { id: 'action', label: 'Action' },
          ];
        (0, o.useEffect)(() => {
          const e = {
            page: U.page + 1,
            sort: ce,
            date: re,
            search: oe || '',
            limit: Z || U.rowsPerPage,
            dispatch: q,
          };
          q((0, _.SG)(e));
        }, [q, oe, U.page, U.rowsPerPage, re, ce, Z]),
          (0, o.useEffect)(() => {
            he(null === X || void 0 === X ? void 0 : X.members);
          }, [X]);
        const ge = [],
          je =
            (null !== xe && void 0 !== xe && xe.length,
            !(null !== xe && void 0 !== xe && xe.length)),
          be = [
            {
              value: 'all',
              label: 'All',
              color: 'success',
              count:
                null === X || void 0 === X || null === (e = X.counts) || void 0 === e
                  ? void 0
                  : e.allCount,
            },
            {
              value: 'active  ',
              label: 'Active',
              color: 'warning',
              count:
                null === X || void 0 === X || null === (l = X.counts) || void 0 === l
                  ? void 0
                  : l.activeCount,
            },
            {
              value: 'inActive',
              label: 'Inctive',
              color: 'error',
              count:
                null === X || void 0 === X || null === (i = X.counts) || void 0 === i
                  ? void 0
                  : i.inActiveCount,
            },
          ];
        (0, o.useEffect)(() => {
          sessionStorage.setItem('page-member', U.page + 1);
        }, [U.page]);
        const Ae = (0, o.useCallback)(
            (e) => {
              const l = null === xe || void 0 === xe ? void 0 : xe.filter((l) => l.id !== e);
              N('Delete success!'),
                he(l),
                U.onUpdatePageDeleteRow(null === ge || void 0 === ge ? void 0 : ge.length);
            },
            [null === ge || void 0 === ge ? void 0 : ge.length, N, U, xe]
          ),
          fe = (0, o.useCallback)(
            (e) => {
              V.push(g.f.dashboard.invoice.edit(e));
            },
            [V]
          ),
          we = (0, o.useCallback)(
            (e) => {
              V.push(g.f.dashboard.invoice.details(e));
            },
            [V]
          ),
          Se = (e) => {
            console.log('row', e), e && ne(e), le(!0);
          },
          Ce = (e) => {
            switch (e) {
              case 'Status':
              default:
                break;
              case 'Search':
                se();
                break;
              case 'Reset':
                B(), se();
            }
          };
        console.log(ce);
        const ye = (e, l) => {
          console.log(e);
          const i = { memberId: e, dispatch: q, sort: ce };
          q((0, _.pK)(i));
        };
        return (0, L.jsxs)(L.Fragment, {
          children: [
            (0, L.jsx)(P.t, { title: 'Member' }),
            ee &&
              (0, L.jsx)(te, {
                isUpdate: ie,
                setOpenMemberId: ne,
                setOpen: le,
                open: ee,
                sort: !0,
              }),
            (0, L.jsxs)(c.A, {
              maxWidth: !O.themeStretch && 'xl',
              children: [
                (0, L.jsx)(E.A, {
                  heading: 'Member',
                  links: [{ name: 'Dashboard', href: g.f.dashboard.root }, { name: 'Member' }],
                  action: (0, L.jsx)(r.A, {
                    flexDirection: 'row',
                    spacing: 2,
                    children: (0, L.jsx)(a.A, {
                      onClick: () => le(!0),
                      variant: 'contained',
                      startIcon: (0, L.jsx)(k.A, { icon: 'mingcute:add-line' }),
                      children: 'Member',
                    }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, L.jsxs)(s.A, {
                  children: [
                    (0, L.jsx)(r.A, {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      children: (0, L.jsx)(A.A, {
                        value: ce,
                        onChange: (e, l) => {
                          me(l), U.setPage(0);
                        },
                        sx: {
                          px: 2.5,
                          boxShadow: `inset 0 -2px 0 0 ${(0, h.X4)(J.palette.grey[500], 0.08)}`,
                        },
                        children:
                          null === be || void 0 === be
                            ? void 0
                            : be.map((e) =>
                                (0, L.jsx)(
                                  f.A,
                                  {
                                    value: e.value,
                                    label: e.label,
                                    iconPosition: 'end',
                                    icon: (0, L.jsx)(b.A, {
                                      variant:
                                        'all' === e.value || e.value === ce ? 'filled' : 'soft',
                                      color: e.color,
                                      children: e.count,
                                    }),
                                  },
                                  e.value
                                )
                              ),
                      }),
                    }),
                    (0, L.jsx)(ae, {
                      onFilters: (e, l) => se(l),
                      setSelectedClass: B,
                      isSearchAvailable: !0,
                      dateFilter: { state: re, setState: de },
                      setSelectedLabModel: K,
                      setPage: () => {
                        U.setPage(0);
                      },
                      setSort: me,
                    }),
                    !(null !== U && void 0 !== U && U.dense) &&
                      ((null === $ || void 0 === $ ? void 0 : $.label) ||
                        oe ||
                        (null === G || void 0 === G ? void 0 : G.label)) &&
                      (0, L.jsx)(ue, {
                        filters: [{ title: 'Search', value: oe }],
                        onFilters: Ce,
                        onResetFilters: Ce,
                        results: null === xe || void 0 === xe ? void 0 : xe.length,
                        sx: { p: 2.5, pt: 0 },
                      }),
                    (0, L.jsxs)(v.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: [
                        (0, L.jsx)(M.Uv, {
                          dense: U.dense,
                          numSelected:
                            null === (F = U.selected) || void 0 === F ? void 0 : F.length,
                          rowCount: null === xe || void 0 === xe ? void 0 : xe.length,
                          onSelectAllRows: (e) => {
                            U.onSelectAllRows(
                              e,
                              xe.map((e) => e.id)
                            );
                          },
                          action: (0, L.jsxs)(r.A, {
                            direction: 'row',
                            children: [
                              (0, L.jsx)(d.A, {
                                title: 'Sent',
                                children: (0, L.jsx)(m.A, {
                                  color: 'primary',
                                  children: (0, L.jsx)(k.A, { icon: 'iconamoon:send-fill' }),
                                }),
                              }),
                              (0, L.jsx)(d.A, {
                                title: 'Download',
                                children: (0, L.jsx)(m.A, {
                                  color: 'primary',
                                  children: (0, L.jsx)(k.A, { icon: 'eva:download-outline' }),
                                }),
                              }),
                              (0, L.jsx)(d.A, {
                                title: 'Print',
                                children: (0, L.jsx)(m.A, {
                                  color: 'primary',
                                  children: (0, L.jsx)(k.A, {
                                    icon: 'solar:printer-minimalistic-bold',
                                  }),
                                }),
                              }),
                              (0, L.jsx)(d.A, {
                                title: 'Delete',
                                children: (0, L.jsx)(m.A, {
                                  color: 'primary',
                                  onClick: Y.onTrue,
                                  children: (0, L.jsx)(k.A, { icon: 'solar:trash-bin-trash-bold' }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, L.jsx)(R.A, {
                          children: (0, L.jsxs)(t.A, {
                            size: U.dense ? 'small' : 'medium',
                            sx: { minWidth: 800 },
                            children: [
                              (0, L.jsx)(M.er, {
                                order: U.order,
                                orderBy: U.orderBy,
                                headLabel: pe,
                                rowCount: null === xe || void 0 === xe ? void 0 : xe.length,
                                numSelected:
                                  null === (W = U.selected) || void 0 === W ? void 0 : W.length,
                                onSort: U.onSort,
                              }),
                              H &&
                                (0, L.jsx)(u.A, {
                                  children: (0, L.jsx)(w.A, {
                                    children: (0, L.jsx)(S.A, {
                                      align: 'center',
                                      colSpan: 12,
                                      sx: { py: 3 },
                                      children: (0, L.jsx)(C.A, {
                                        sx: { textAlign: 'center' },
                                        children: (0, L.jsx)(y.A, { color: 'warning' }),
                                      }),
                                    }),
                                  }),
                                }),
                              (0, L.jsx)(u.A, {
                                children: (xe || []).map((e, l) => {
                                  var i;
                                  return (0, L.jsx)(
                                    T,
                                    {
                                      index: l,
                                      page: U.page + 1,
                                      rowsPerPage: Z || U.rowsPerPage || 10,
                                      handleEditClick: Se,
                                      row: e,
                                      selected:
                                        null === U ||
                                        void 0 === U ||
                                        null === (i = U.selected) ||
                                        void 0 === i
                                          ? void 0
                                          : i.includes(e.id),
                                      onSelectRow: () => U.onSelectRow(e.id),
                                      onViewRow: () => we(e.id),
                                      onEditRow: () => fe(e.id),
                                      onDeleteRow: () => Ae(e.id),
                                      loading: H,
                                      colSpan: null === pe || void 0 === pe ? void 0 : pe.length,
                                      sort: ce,
                                      setSort: me,
                                      onChangeStatus: ye,
                                    },
                                    e.id
                                  );
                                }),
                              }),
                              (0, L.jsx)(M.Sm, { notFound: je }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, L.jsx)(M.We, {
                      count: ve || 0,
                      page: U.page,
                      rowsPerPage: U.rowsPerPage,
                      onPageChange: U.onChangePage,
                      onRowsPerPageChange: U.onChangeRowsPerPage,
                      dense: U.dense,
                      onChangeDense: U.onChangeDense,
                      identifier: Q,
                    }),
                  ],
                }),
              ],
            }),
            (0, L.jsx)(D.T, {
              open: Y.value,
              onClose: Y.onFalse,
              title: 'Delete',
              content: (0, L.jsxs)(L.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, L.jsxs)('strong', { children: [' ', U.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, L.jsx)(a.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  Y.onFalse();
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
//# sourceMappingURL=9342.3f79169d.chunk.js.map
