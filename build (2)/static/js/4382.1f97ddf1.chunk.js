'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [4382],
  {
    74382: (e, l, o) => {
      o.r(l), o.d(l, { default: () => J });
      var i = o(86178),
        n = o.n(i),
        s = o(53536),
        t = o(62378),
        r = o(65043),
        a = o(79456),
        d = o(36631),
        c = o(74600),
        h = o(94496),
        u = o(49633),
        x = o(12110),
        m = o(96446),
        v = o(45376),
        p = o(67784),
        g = o(79650),
        A = o(71806),
        j = o(73460),
        b = o(68738),
        f = o(39652),
        w = o(8555),
        C = o(97334),
        S = o(77739),
        y = o(71716),
        k = o(69805),
        _ = o(88417),
        U = o(30743),
        P = o(75618),
        I = o(2370),
        D = o(77804),
        L = o(7805),
        O = o(89665),
        E = o(63404),
        R = o(50402),
        z = o(24858),
        B = o(38246),
        N = o(26240),
        T = o(30344),
        q = o(83462),
        F = o(4219),
        W = o(35316),
        V = o(71861),
        $ = o(29347),
        H = o(97352),
        K = o(70579);
      function M(e) {
        var l, o, i;
        let { open: n, setOpen: s, isUpdate: t, setOpenSchoolUserId: d } = e;
        const h = (0, N.A)(),
          x = (0, T.A)(h.breakpoints.down('md')),
          g = (0, r.useMemo)(() => {
            var e, l;
            return {
              label:
                null === t || void 0 === t || null === (e = t.school) || void 0 === e
                  ? void 0
                  : e.name,
              value:
                null === t || void 0 === t || null === (l = t.school) || void 0 === l
                  ? void 0
                  : l._id,
            };
          }, [t]),
          [A, j] = (0, r.useState)(g),
          [b, f] = (0, r.useState)(''),
          w = () => {
            s(!1), d({});
          },
          C = (0, a.wA)(),
          {
            loading: S,
            error: y,
            schoolList: k,
          } = (0, a.d4)((e) => ({
            loading: e.country.loading,
            schoolList: e.school.school,
            error: e.country.error,
          })),
          U = { school: '', email: '', name: '', phone: '' },
          {
            register: P,
            handleSubmit: D,
            formState: { errors: L },
            reset: O,
          } = (0, z.mN)({ defaultValues: U }),
          E = () => {
            O(U);
          };
        (0, r.useEffect)(() => {
          null !== t && void 0 !== t && t._id
            ? O({
                email: null === t || void 0 === t ? void 0 : t.email,
                name: null === t || void 0 === t ? void 0 : t.name,
                phone: null === t || void 0 === t ? void 0 : t.phone,
              })
            : O({ email: '', name: '', phone: '' });
        }, [O, t]),
          console.log(t);
        const R = (e) => {
          f(e);
        };
        (0, r.useEffect)(() => {
          const e = { page: '', search: b, dispatch: C, limit: '', sort: '' };
          C((0, _.Kf)(e));
        }, [C, b]);
        const M = [
          { label: 'All', value: '' },
          ...((null === k || void 0 === k ? void 0 : k.schools) || []).map((e) => ({
            label: null === e || void 0 === e ? void 0 : e.name,
            value: null === e || void 0 === e ? void 0 : e._id,
          })),
        ];
        return (
          console.log(A),
          (0, K.jsx)('div', {
            children: (0, K.jsxs)(q.A, {
              fullScreen: x,
              open: n,
              onClose: w,
              'aria-labelledby': 'responsive-dialog-title',
              children: [
                (0, K.jsx)(F.A, {
                  id: 'responsive-dialog-title',
                  children:
                    null !== t && void 0 !== t && t._id
                      ? 'Update School User'
                      : 'Create School User',
                }),
                (0, K.jsx)(W.A, {
                  sx: { minWidth: '450px' },
                  children: (0, K.jsx)('form', {
                    onSubmit: D((e, l) =>
                      (async (e, l) => {
                        console.log(e), null === l || void 0 === l || l.preventDefault();
                        const o = {
                          state: { ...e, school: null === A || void 0 === A ? void 0 : A.value },
                          dispatch: C,
                          handleClose: w,
                          handleClear: E,
                        };
                        if (null !== t && void 0 !== t && t._id) {
                          const l = {
                            state: {
                              name: null === e || void 0 === e ? void 0 : e.name,
                              school: null === A || void 0 === A ? void 0 : A.value,
                            },
                            schoolUserId: null === t || void 0 === t ? void 0 : t._id,
                            dispatch: C,
                            handleClose: w,
                            handleClear: E,
                          };
                          C((0, I.Dw)(l));
                        } else delete o.state.status, C((0, I.gE)(o));
                      })(e, l)
                    ),
                    children: (0, K.jsxs)(c.A, {
                      direction: 'column',
                      children: [
                        (0, K.jsx)(c.A, {
                          sx: { width: '100%', marginBottom: '15px' },
                          spacing: 2,
                          children:
                            y.message &&
                            (0, K.jsx)(V.A, {
                              severity: 'error',
                              children: null === y || void 0 === y ? void 0 : y.message,
                            }),
                        }),
                        (0, K.jsx)(c.A, {
                          direction: 'row',
                          sx: { marginBottom: 3, flexDirection: 'column' },
                          children: (0, K.jsx)(v.A, {
                            id: 'school-select-demo',
                            options: M,
                            autoHighlight: !0,
                            size: 'small',
                            className: 'small-select',
                            getOptionLabel: (e) => e.label,
                            defaultValue:
                              null !== A && void 0 !== A && A.value
                                ? A
                                : { label: 'select school...', value: '' },
                            onChange: (e, l) => {
                              j(l || '');
                            },
                            renderOption: (e, l) =>
                              (0, K.jsx)(m.A, {
                                component: 'li',
                                sx: { '& > img': { mr: 2, flexShrink: 0 } },
                                ...e,
                                children: null === l || void 0 === l ? void 0 : l.label,
                              }),
                            renderInput: (e) =>
                              (0, K.jsx)(p.A, {
                                ...e,
                                label: 'School',
                                onChange: R,
                                inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                              }),
                          }),
                        }),
                        (0, K.jsx)(c.A, {
                          spacing: 2,
                          direction: 'row',
                          sx: { marginBottom: '1rem' },
                          children: (0, K.jsx)(p.A, {
                            required: !0,
                            name: 'name',
                            label: 'Name',
                            ...P('name', { required: { value: !1, message: 'name is required' } }),
                            sx: { width: '100%', mb: 2 },
                            error: !(null === L || void 0 === L || !L.name),
                            helperText:
                              null === L || void 0 === L || null === (l = L.name) || void 0 === l
                                ? void 0
                                : l.message,
                            size: 'small',
                            InputLabelProps: { shrink: !0 },
                            type: 'text',
                          }),
                        }),
                        (0, K.jsxs)(c.A, {
                          spacing: 2,
                          direction: 'row',
                          sx: { marginBottom: '1rem' },
                          children: [
                            (0, K.jsx)(p.A, {
                              required: !0,
                              name: 'phone',
                              label: 'phone',
                              ...P('phone', {
                                required: { value: !1, message: 'Phone is required' },
                                maxLength: {
                                  value: 15,
                                  message: 'Phone number must be 15 characters',
                                },
                                minLength: {
                                  value: 9,
                                  message: 'Phone number must be 9 characters',
                                },
                              }),
                              sx: { width: '100%', mb: 2 },
                              error: !(null === L || void 0 === L || !L.phone),
                              helperText:
                                null === L || void 0 === L || null === (o = L.phone) || void 0 === o
                                  ? void 0
                                  : o.message,
                              size: 'small',
                              InputLabelProps: { shrink: !0 },
                              type: 'number',
                            }),
                            (0, K.jsx)(p.A, {
                              required: !0,
                              name: 'email',
                              label: 'Email',
                              ...P('email', {
                                required: { value: !1, message: 'Email is required' },
                              }),
                              error: !!L.email,
                              helperText:
                                null === L || void 0 === L || null === (i = L.email) || void 0 === i
                                  ? void 0
                                  : i.message,
                              sx: { width: '100%', mb: 2 },
                              size: 'small',
                              type: 'email',
                              InputLabelProps: { shrink: !0 },
                            }),
                          ],
                        }),
                        (0, K.jsxs)($.A, {
                          sx: { mt: 2, px: 0 },
                          children: [
                            (0, K.jsx)(u.A, { autoFocus: !0, onClick: w, children: 'Cancel' }),
                            (0, K.jsx)(B.A, {
                              sx: {
                                backgroundColor: H.colors.green,
                                color: 'white',
                                padding: '5px 20px',
                              },
                              size: 'small',
                              type: 'submit',
                              variant: 'contained',
                              color: 'info',
                              loading: S,
                              autoFocus: !0,
                              children: null !== t && void 0 !== t && t._id ? 'Update ' : 'Create ',
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
              ],
            }),
          })
        );
      }
      const Y = [
        { _id: 'created_on', label: 'Date', alignRight: !1 },
        { _id: 'name', label: 'Name ', alignRight: !1 },
        { _id: 'email', label: 'Email', alignRight: !1 },
        { _id: 'phone', label: 'Phone', alignRight: !1 },
        { _id: 'school', label: 'School', alignRight: !1 },
        { _id: '', label: 'Action', alignRight: !0 },
      ];
      function J() {
        var e, l;
        const o = (0, a.wA)(),
          i = (0, L.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          {
            loading: z,
            schoolUserList: B,
            schoolList: N,
            ExcelData: T,
          } = (0, a.d4)((e) => ({
            loading: e.schoolUser.loading,
            schoolUserList: e.schoolUser.schoolUser,
            schoolList: e.school.school,
            ExcelData: e.excel.ExcelData,
          }));
        console.log(B);
        const [q, F] = (0, r.useState)({ tab: 0, label: 'courses' }),
          { isCreateAllowed: W, isUpdateAllowed: V, isDeleteAllowed: $ } = (0, k.J)('SCHOOL_USER'),
          [H, J] = (0, r.useState)({}),
          [X, G] = (0, r.useState)(!1),
          [Q, Z] = (0, r.useState)(!1),
          [ee, le] = (0, r.useState)('asc'),
          [oe, ie] = (0, r.useState)(''),
          [ne, se] = (0, r.useState)([]),
          [te, re] = (0, r.useState)(''),
          [ae, de] = (0, r.useState)(0),
          [ce, he] = (0, r.useState)(5),
          ue = null === B || void 0 === B ? void 0 : B.total,
          xe = 'admin-schoolUser',
          me = sessionStorage.getItem(`rowsPerPage_${xe}`),
          [ve, pe] = (0, r.useState)(''),
          [ge, Ae] = (0, r.useState)('');
        (0, r.useEffect)(() => {
          const e = {
            page: ae + 1,
            search: te,
            dispatch: o,
            limit: me || i.rowsPerPage,
            school: null === ve || void 0 === ve ? void 0 : ve.value,
          };
          o((0, I.zt)(e));
        }, [o, ae, ce, te, me, null === ve || void 0 === ve ? void 0 : ve.value, i.rowsPerPage]);
        const je = () => {
          Z(!1);
        };
        console.log(ce);
        const be = ae > 0 ? Math.max(0, (1 + ae) * ce - ue) : 0,
          fe = (e) => {
            Ae(e);
          };
        (0, r.useEffect)(() => {
          const e = { page: '', search: ge || '', dispatch: o, limit: '', sort: '' };
          o((0, _.Kf)(e));
        }, [o, ge]);
        const we = [
          { label: 'All', value: '' },
          ...((null === N || void 0 === N ? void 0 : N.schools) || []).map((e) => ({
            label: null === e || void 0 === e ? void 0 : e.name,
            value: null === e || void 0 === e ? void 0 : e._id,
          })),
        ];
        (0, r.useEffect)(() => {
          const e = {
            module_type: 'school_user',
            sort: '',
            date: '',
            search: te || '',
            partner: '',
            partner_type: '',
            lab_model: '',
            status: '',
            type: '',
            country: '',
            school: null === ve || void 0 === ve ? void 0 : ve.value,
            dispatch: o,
          };
          o((0, P.yC)(e));
        }, [o, te, null === ve || void 0 === ve ? void 0 : ve.value]);
        const Ce = (0, s.map)(null === T || void 0 === T ? void 0 : T.schoolusers, (e, l) => {
          var o, i;
          return {
            ...e,
            sl: l,
            name: null === e || void 0 === e ? void 0 : e.name,
            phone: null === e || void 0 === e ? void 0 : e.phone,
            email: null === e || void 0 === e ? void 0 : e.email,
            school: null === (o = e.school) || void 0 === o ? void 0 : o.name,
            user:
              null === e || void 0 === e || null === (i = e.user) || void 0 === i ? void 0 : i.name,
          };
        });
        return (0, K.jsxs)(K.Fragment, {
          children: [
            (0, K.jsx)(U.t, { title: 'School User' }),
            X && (0, K.jsx)(M, { setOpen: G, open: X, isUpdate: H, setOpenSchoolUserId: J }),
            (0, K.jsx)(R.A, {
              onConfirmClick: () => {
                const e = {
                  dispatch: o,
                  schoolUserId: null === H || void 0 === H ? void 0 : H._id,
                  handleCloseDeleteDialog: je,
                };
                o((0, I.hk)(e));
              },
              setOpen: Z,
              open: Q,
              item: [H.name],
              title: 'School User',
            }),
            (0, K.jsxs)(c.A, {
              direction: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 5,
              children: [
                (0, K.jsx)(h.A, {
                  variant: 'h4',
                  gutterBottom: !0,
                  sx: { marginBottom: '0px' },
                  children: 'School User',
                }),
                (0, K.jsxs)(c.A, {
                  spacing: 2,
                  flexDirection: 'row',
                  alignItems: 'center',
                  children: [
                    T &&
                      (null === T || void 0 === T ? void 0 : T.schoolusers) &&
                      (null === T || void 0 === T || null === (e = T.schoolusers) || void 0 === e
                        ? void 0
                        : e.length) > 0 &&
                      (0, K.jsx)(u.A, {
                        sx: {
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                        },
                        children: (0, K.jsxs)(t.CSVLink, {
                          data: Ce,
                          headers: [
                            { label: 'sl', key: 'sl' },
                            { label: 'Name', key: 'name' },
                            { label: 'Phone', key: 'phone' },
                            { label: 'Email', key: 'email' },
                            { label: 'School', key: 'school' },
                            { label: 'User', key: 'user' },
                          ],
                          filename: 'School User-List.csv',
                          style: {
                            textDecoration: 'none',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                          },
                          children: [
                            (0, K.jsx)(d.A, { sx: { marginRight: '5px' } }),
                            ' Download (',
                            null === T || void 0 === T ? void 0 : T.schoolusers.length,
                            ')',
                          ],
                        }),
                      }),
                    W &&
                      (0, K.jsx)(u.A, {
                        onClick: () => G(!0),
                        variant: 'contained',
                        startIcon: (0, K.jsx)(D.A, { icon: 'eva:plus-fill' }),
                        type: 'button',
                        children: 'New School User',
                      }),
                  ],
                }),
              ],
            }),
            (0, K.jsxs)(x.A, {
              sx: { padding: 3 },
              children: [
                (0, K.jsxs)(c.A, {
                  direction: 'row',
                  alignItems: 'start',
                  justifyContent: 'space-between',
                  display: 'flex',
                  children: [
                    (0, K.jsx)(m.A, {
                      sx: { marginTop: -1.3 },
                      children: (0, K.jsx)(E.A, {
                        numSelected: ne.length,
                        filterName: te,
                        onFilterName: (e) => {
                          de(0), re(e.target.value);
                        },
                        setType: F,
                        type: q,
                        heading: {
                          title: 'School User list',
                          subTitle: `Total ${null === B || void 0 === B ? void 0 : B.total} School User`,
                        },
                        children: '',
                      }),
                    }),
                    (0, K.jsx)(c.A, {
                      direction: 'row',
                      sx: { flexDirection: 'column' },
                      children: (0, K.jsx)(v.A, {
                        id: 'school-select-demo',
                        options: we,
                        autoHighlight: !0,
                        sx: { width: 300 },
                        size: 'small',
                        className: 'small-select',
                        getOptionLabel: (e) => e.label,
                        defaultValue:
                          null !== ve && void 0 !== ve && ve.value
                            ? ve
                            : { label: 'select school...', value: '' },
                        onChange: (e, l) => {
                          pe(l || '');
                        },
                        renderOption: (e, l) =>
                          (0, K.jsx)(m.A, {
                            component: 'li',
                            sx: { '& > img': { mr: 2, flexShrink: 0 } },
                            ...e,
                            children: null === l || void 0 === l ? void 0 : l.label,
                          }),
                        renderInput: (e) =>
                          (0, K.jsx)(p.A, {
                            ...e,
                            label: 'School',
                            onChange: fe,
                            inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                          }),
                      }),
                    }),
                  ],
                }),
                (0, K.jsx)(g.A, {
                  sx: { minWidth: 800 },
                  children: (0, K.jsxs)(A.A, {
                    children: [
                      z &&
                        (0, K.jsx)(j.A, {
                          children: (0, K.jsx)(b.A, {
                            children: (0, K.jsx)(f.A, {
                              align: 'center',
                              colSpan: 12,
                              sx: { py: 3 },
                              children: (0, K.jsx)(w.A, {
                                sx: { textAlign: 'center' },
                                children: (0, K.jsx)(C.A, { color: 'warning' }),
                              }),
                            }),
                          }),
                        }),
                      (null === B || void 0 === B ? void 0 : B.schoolusers) <= 0
                        ? (0, K.jsx)(j.A, {
                            children: (0, K.jsx)(b.A, {
                              children: (0, K.jsx)(f.A, {
                                align: 'center',
                                colSpan: 12,
                                sx: { py: 3 },
                                children: (0, K.jsxs)(w.A, {
                                  sx: { textAlign: 'center' },
                                  children: [
                                    (0, K.jsx)(h.A, {
                                      variant: 'h6',
                                      paragraph: !0,
                                      children: 'No School User yet!',
                                    }),
                                    (0, K.jsxs)(h.A, {
                                      variant: 'body2',
                                      children: [
                                        'No results found \xa0',
                                        (0, K.jsx)('br', {}),
                                        ' Try checking for typos or using complete words.',
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                            }),
                          })
                        : (0, K.jsxs)(K.Fragment, {
                            children: [
                              (0, K.jsx)(O.A, {
                                order: ee,
                                orderBy: oe,
                                headLabel: Y,
                                rowCount: ue,
                                onRequestSort: (e, l) => {
                                  le(oe === l && 'asc' === ee ? 'desc' : 'asc'), ie(l);
                                },
                                numSelected: ne.length,
                                onSelectAllClick: (e) => {
                                  if (e.target.checked) {
                                    var l;
                                    const e =
                                      null === B ||
                                      void 0 === B ||
                                      null === (l = B.list) ||
                                      void 0 === l
                                        ? void 0
                                        : l.map((e) => e._id);
                                    se(e);
                                  } else se([]);
                                },
                              }),
                              (0, K.jsxs)(j.A, {
                                children: [
                                  null === B ||
                                  void 0 === B ||
                                  null === (l = B.schoolusers) ||
                                  void 0 === l
                                    ? void 0
                                    : l.map((e, l) => {
                                        const {
                                            _id: o,
                                            phone: i,
                                            email: s,
                                            school: t,
                                            name: r,
                                            createdAt: a,
                                          } = e,
                                          d = -1 !== ne.indexOf(o);
                                        return (0, K.jsxs)(
                                          b.A,
                                          {
                                            hover: !0,
                                            tabIndex: -1,
                                            role: 'checkbox',
                                            selected: d,
                                            children: [
                                              (0, K.jsx)(f.A, {
                                                align: 'left',
                                                children: n()(a).format('ll'),
                                              }),
                                              (0, K.jsx)(f.A, { align: 'left', children: r }),
                                              (0, K.jsx)(f.A, { align: 'left', children: s }),
                                              (0, K.jsx)(f.A, {
                                                align: 'left',
                                                children: (0, K.jsx)(c.A, {
                                                  direction: 'row',
                                                  alignItems: 'center',
                                                  spacing: 2,
                                                  children: i,
                                                }),
                                              }),
                                              (0, K.jsx)(f.A, {
                                                align: 'left',
                                                children:
                                                  null === t || void 0 === t ? void 0 : t.name,
                                              }),
                                              (0, K.jsx)(f.A, {
                                                align: 'right',
                                                children: (0, K.jsxs)(c.A, {
                                                  direction: 'row',
                                                  alignItems: 'center',
                                                  justifyContent: 'end',
                                                  children: [
                                                    (0, K.jsx)(S.A, {
                                                      title: V
                                                        ? 'Edit'
                                                        : "You don't have permission",
                                                      children: (0, K.jsx)('span', {
                                                        children: (0, K.jsx)(y.A, {
                                                          disabled: !V,
                                                          size: 'large',
                                                          color: 'inherit',
                                                          onClick: () =>
                                                            ((e) => {
                                                              e && J(e), G(!0);
                                                            })(e),
                                                          children: (0, K.jsx)(D.A, {
                                                            icon: 'eva:edit-fill',
                                                          }),
                                                        }),
                                                      }),
                                                    }),
                                                    (0, K.jsx)(S.A, {
                                                      title: $
                                                        ? 'Delete'
                                                        : "You don't have permission",
                                                      children: (0, K.jsx)('span', {
                                                        children: (0, K.jsx)(y.A, {
                                                          disabled: !$,
                                                          size: 'large',
                                                          color: 'error',
                                                          onClick: () =>
                                                            ((e) => {
                                                              J(e), Z(!0);
                                                            })(e),
                                                          children: (0, K.jsx)(D.A, {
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
                                          o
                                        );
                                      }),
                                  be > 0 &&
                                    (0, K.jsx)(b.A, {
                                      style: { height: 53 * be },
                                      children: (0, K.jsx)(f.A, { colSpan: 6 }),
                                    }),
                                ],
                              }),
                            ],
                          }),
                    ],
                  }),
                }),
                (0, K.jsx)(L.We, {
                  rowsPerPageOptions: [1, 5, 10, 25],
                  count: ue,
                  page: ae,
                  onPageChange: (e, l) => {
                    de(l);
                  },
                  onRowsPerPageChange: (e) => {
                    de(0), he(parseInt(e.target.value, 10));
                  },
                  identifier: xe,
                }),
              ],
            }),
          ],
        });
      }
    },
    50402: (e, l, o) => {
      o.d(l, { A: () => c });
      o(65043);
      var i = o(38246),
        n = o(83462),
        s = o(4219),
        t = o(35316),
        r = o(29347),
        a = o(49633),
        d = o(70579);
      function c(e) {
        let {
          open: l,
          setOpen: o,
          onClose: c,
          content: h,
          onConfirmClick: u,
          title: x,
          loading: m,
        } = e;
        return (0, d.jsxs)(n.A, {
          open: l,
          onClose: c,
          'aria-labelledby': 'confirm-dialog-title',
          maxWidth: 'sm',
          fullWidth: !0,
          children: [
            (0, d.jsx)(s.A, { id: 'confirm-dialog-title', children: x || 'Confirm Action' }),
            (0, d.jsx)(t.A, { children: h || 'Are you sure you want to proceed' }),
            (0, d.jsxs)(r.A, {
              children: [
                (0, d.jsx)(a.A, { onClick: c, children: 'Cancel' }),
                (0, d.jsx)(i.A, {
                  loading: m,
                  onClick: u,
                  color: 'error',
                  variant: 'contained',
                  children: 'Confirm',
                }),
              ],
            }),
          ],
        });
      }
    },
    89665: (e, l, o) => {
      o.d(l, { A: () => h });
      var i = o(84882),
        n = o(68738),
        s = o(39652),
        t = o(1273),
        r = o(58093),
        a = o(96446),
        d = o(70579);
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
      function h(e) {
        let {
          order: l,
          orderBy: o,
          rowCount: h,
          headLabel: u,
          numSelected: x,
          onRequestSort: m,
          onSelectAllClick: v,
          isCheckBox: p,
        } = e;
        const g = () => {
          console.warn('sort off');
        };
        return (0, d.jsx)(i.A, {
          children: (0, d.jsxs)(n.A, {
            children: [
              p &&
                (0, d.jsx)(s.A, {
                  padding: 'checkbox',
                  children: (0, d.jsx)(t.A, {
                    indeterminate: x > 0 && x < h,
                    checked: h > 0 && x === h,
                    onChange: v,
                  }),
                }),
              u.map((e) => {
                return (0, d.jsx)(
                  s.A,
                  {
                    align: e.alignRight ? 'right' : 'left',
                    sortDirection: o === e._id && l,
                    children: (0, d.jsxs)(r.A, {
                      hideSortIcon: !0,
                      active: o === e._id,
                      direction: o === e._id ? l : 'asc',
                      onClick:
                        null !== e && void 0 !== e && e.isSortOff
                          ? g
                          : ((i = e._id),
                            (e) => {
                              m(e, i);
                            }),
                      children: [
                        e.label,
                        o === e._id
                          ? (0, d.jsx)(a.A, {
                              sx: { ...c },
                              children: 'desc' === l ? 'sorted descending' : 'sorted ascending',
                            })
                          : null,
                      ],
                    }),
                  },
                  e._id
                );
                var i;
              }),
            ],
          }),
        });
      }
    },
    63404: (e, l, o) => {
      o.d(l, { A: () => f });
      o(65043);
      var i = o(34535),
        n = o(90310),
        s = o(55263),
        t = o(74050),
        r = o(29013),
        a = o(40360),
        d = o(96446),
        c = o(51787),
        h = o(94496),
        u = o(74600),
        x = o(77739),
        m = o(71716),
        v = o(62098),
        p = o(97352),
        g = o(77804),
        A = o(70579);
      const j = (0, i.Ay)(s.A)((e) => {
          let { theme: l } = e;
          return {
            height: 96,
            display: 'flex',
            justifyContent: 'space-between',
            padding: l.spacing(0, 1, 0, 3),
          };
        }),
        b = (0, i.Ay)(t.A)((e) => {
          let { theme: l } = e;
          return {
            width: window.innerWidth <= 414 ? 240 : 340,
            transition: l.transitions.create(['box-shadow', 'width'], {
              easing: l.transitions.easing.easeInOut,
              duration: l.transitions.duration.shorter,
            }),
            ...(window.innerWidth <= 414
              ? {}
              : { '&.Mui-focused': { width: 340, boxShadow: l.customShadows.z8 } }),
            '& fieldset': {
              borderWidth: '1px !important',
              borderColor: `${(0, n.X4)(l.palette.grey[500], 0.32)} !important`,
            },
          };
        });
      function f(e) {
        let {
          numSelected: l,
          onFilterName: o,
          setType: i,
          type: n,
          handleDelete: s,
          tabs: t,
          heading: f,
          children: w,
        } = e;
        const C = (0, v.A)('sm', 'xs');
        return (0, A.jsxs)(j, {
          sx: { ...(l > 0 && { color: 'primary.main', bgcolor: 'primary.lighter' }) },
          children: [
            t
              ? (0, A.jsx)(r.A, {
                  textColor: 'inherit',
                  indicatorColor: 'inherit',
                  value: null === n || void 0 === n ? void 0 : n.tab,
                  onChange: (e, l) => {
                    var o, n;
                    i({
                      tab: l,
                      label:
                        null === e ||
                        void 0 === e ||
                        null === (o = e.target) ||
                        void 0 === o ||
                        null === (n = o.innerText) ||
                        void 0 === n
                          ? void 0
                          : n.toLowerCase(),
                    });
                  },
                  'aria-label': 'icon position tabs example',
                  children:
                    null === t || void 0 === t
                      ? void 0
                      : t.map((e, l) =>
                          (0, A.jsx)(
                            a.A,
                            {
                              sx: {
                                borderBottom:
                                  (null === n || void 0 === n ? void 0 : n.tab) === e.tabId &&
                                  `1px solid ${p.colors.green}`,
                                color:
                                  (null === n || void 0 === n ? void 0 : n.tab) === e.tabId
                                    ? p.colors.green
                                    : p.colors.primary,
                              },
                              icon: e.icon,
                              iconPosition: 'start',
                              label: e.label,
                            },
                            l
                          )
                        ),
                })
              : (0, A.jsx)(d.A, {
                  children: C
                    ? (0, A.jsxs)(A.Fragment, {
                        children: [
                          (0, A.jsx)(b, {
                            size: 'small',
                            sx: { mr: 1, my: 1, width: 200 },
                            onChange: o,
                            placeholder: 'Search...',
                            startAdornment: (0, A.jsx)(c.A, {
                              position: 'start',
                              children: (0, A.jsx)(g.A, {
                                icon: 'eva:search-fill',
                                sx: { color: 'text.disabled', width: 20, height: 20 },
                              }),
                            }),
                          }),
                          (0, A.jsx)(h.A, {
                            component: 'div',
                            variant: 'caption',
                            children: null === f || void 0 === f ? void 0 : f.subTitle,
                          }),
                        ],
                      })
                    : (0, A.jsx)(A.Fragment, {}),
                }),
            l > 0
              ? (0, A.jsxs)(A.Fragment, {
                  children: [
                    (0, A.jsxs)(h.A, {
                      component: 'div',
                      variant: 'subtitle1',
                      children: [l, ' selected'],
                    }),
                    (0, A.jsx)(u.A, {
                      direction: 'row',
                      children: (0, A.jsx)(x.A, {
                        title: 'Delete',
                        children:
                          s &&
                          (0, A.jsxs)(u.A, {
                            direction: 'row',
                            alignItems: 'center',
                            children: [
                              (0, A.jsx)(m.A, {
                                onClick: s,
                                children: (0, A.jsx)(g.A, { icon: 'eva:trash-2-fill' }),
                              }),
                              (0, A.jsx)(h.A, {
                                color: 'black',
                                variant: 'body2',
                                paragraph: !0,
                                mb: 0,
                                children: 'Delete',
                              }),
                            ],
                          }),
                      }),
                    }),
                  ],
                })
              : (0, A.jsx)(u.A, {
                  children: C
                    ? ''
                    : (0, A.jsxs)(A.Fragment, {
                        children: [
                          (0, A.jsx)(b, {
                            size: 'small',
                            sx: { mr: 1, mt: 0 },
                            onChange: o,
                            placeholder: 'Search...',
                            startAdornment: (0, A.jsx)(c.A, {
                              position: 'start',
                              children: (0, A.jsx)(g.A, {
                                icon: 'eva:search-fill',
                                sx: { color: 'text.disabled', width: 20, height: 20 },
                              }),
                            }),
                          }),
                          (0, A.jsx)(h.A, {
                            sx: { padding: 1 },
                            component: 'div',
                            variant: 'caption',
                            children: null === f || void 0 === f ? void 0 : f.subTitle,
                          }),
                        ],
                      }),
                }),
            w,
          ],
        });
      }
    },
  },
]);
//# sourceMappingURL=4382.1f97ddf1.chunk.js.map
