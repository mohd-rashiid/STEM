'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [4333],
  {
    4333: (e, l, o) => {
      o.r(l), o.d(l, { default: () => ge });
      var i = o(53536),
        n = o(62378),
        t = o(79456),
        a = o(65043),
        s = o(12110),
        d = o(71806),
        r = o(74600),
        c = o(49633),
        u = o(77739),
        v = o(19252),
        p = o(73460),
        h = o(71716),
        m = o(79650),
        x = o(36631),
        b = o(67132),
        g = o(22590),
        A = o(59229),
        j = o(73705),
        _ = o(30743),
        S = o(68738),
        C = o(39652),
        f = o(8555),
        w = o(97334),
        y = o(69805),
        P = o(32044),
        k = o(77804),
        D = o(69600),
        L = o(70074),
        M = o(29070),
        I = o(83858),
        E = o(33546),
        R = o(7805),
        F = o(50402),
        Y = o(80899),
        O = o(86178),
        T = o.n(O),
        z = o(24858),
        N = o(18403),
        W = o(38246),
        U = o(26240),
        B = o(56186),
        q = o(30344),
        V = o(71861),
        H = o(67784),
        K = o(45376),
        Z = o(96446),
        $ = o(51787),
        J = o(83462),
        X = o(4219),
        G = o(35316),
        Q = o(29347),
        ee = o(88417),
        le = o(77105),
        oe = o(87410),
        ie = o(70579);
      function ne(e) {
        var l, o, i, n, s, d, u, v, p, h, m, x, b;
        let { open: g, setOpen: A, isUpdate: j, setSubscriptionData: _, subscriptionPage: S } = e;
        const C = (0, U.A)(),
          f = (0, t.wA)(),
          w = (0, q.A)(C.breakpoints.down('md')),
          [y, k] = (0, a.useState)(!1),
          [D, L] = (0, a.useState)(null),
          M = () => {
            A(!1), _({});
          },
          {
            loading: I,
            error: E,
            schoolList: R,
          } = (0, t.d4)((e) => ({
            loading: e.subscription.loading,
            error: e.subscription.error,
            labModelList: e.labModel.labModel,
            schoolList: e.school.school,
          })),
          F = Y.Ik().shape({
            school: Y.Ik().shape({ label: Y.Yj(), value: Y.Yj() }),
            lab_model: Y.Ik().shape({ label: Y.Yj(), value: Y.Yj() }),
            start_date: Y.Yj(),
            end_date: Y.Yj(),
            lab_amount: Y.ai(),
            course_amount: Y.ai(),
            discount: Y.ai(),
            total_amount: Y.ai(),
            payment_status: Y.Yj(),
          }),
          O = (0, a.useMemo)(() => {
            var e, l;
            return {
              label:
                (null === j || void 0 === j || null === (e = j.lab_model) || void 0 === e
                  ? void 0
                  : e.title) || '',
              value:
                (null === j || void 0 === j || null === (l = j.lab_model) || void 0 === l
                  ? void 0
                  : l._id) || '',
            };
          }, [j]),
          ne = (0, a.useMemo)(() => {
            var e, l;
            return {
              label:
                (null === j || void 0 === j || null === (e = j.school) || void 0 === e
                  ? void 0
                  : e.name) || '',
              value:
                (null === j || void 0 === j || null === (l = j.school) || void 0 === l
                  ? void 0
                  : l._id) || '',
            };
          }, [j]),
          [te, ae] = (0, a.useState)(ne || {}),
          [se, de] = (0, a.useState)(''),
          re =
            null === R || void 0 === R || null === (l = R.schools) || void 0 === l
              ? void 0
              : l.find(
                  (e) =>
                    (null === e || void 0 === e ? void 0 : e._id) ===
                    (null === te || void 0 === te ? void 0 : te.value)
                ),
          ce =
            null !== j && void 0 !== j && j.start_date
              ? T()(null === j || void 0 === j ? void 0 : j.start_date).format('YYYY-MM-DD')
              : '',
          ue =
            null !== j && void 0 !== j && j.end_date
              ? T()(null === j || void 0 === j ? void 0 : j.end_date).format('YYYY-MM-DD')
              : '',
          ve = (0, a.useMemo)(
            () => ({
              school: ne || {},
              lab_model: O || {},
              start_date: ce || '',
              end_date: ue || '',
              lab_amount: (null === j || void 0 === j ? void 0 : j.lab_amount) || 0,
              course_amount: (null === j || void 0 === j ? void 0 : j.course_amount) || 0,
              discount: (null === j || void 0 === j ? void 0 : j.discount) || 0,
              total_amount: (null === j || void 0 === j ? void 0 : j.total_amount) || 0,
              payment_status: (null === j || void 0 === j ? void 0 : j.payment_status) || 'unpaid',
            }),
            [
              ne,
              O,
              ce,
              ue,
              null === j || void 0 === j ? void 0 : j.lab_amount,
              null === j || void 0 === j ? void 0 : j.course_amount,
              null === j || void 0 === j ? void 0 : j.discount,
              null === j || void 0 === j ? void 0 : j.total_amount,
              null === j || void 0 === j ? void 0 : j.payment_status,
            ]
          );
        (0, a.useEffect)(() => {
          var e, l;
          j &&
            ae({
              value:
                (null === j || void 0 === j || null === (e = j.school) || void 0 === e
                  ? void 0
                  : e._id) || '',
              label:
                (null === j || void 0 === j || null === (l = j.school) || void 0 === l
                  ? void 0
                  : l.name) || '',
            });
        }, [j]);
        const pe = [
            ...((null === R || void 0 === R ? void 0 : R.schools) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          he = (e) => {
            de(e.target.value);
          };
        (0, a.useEffect)(() => {
          const e = { page: 1, search: se, limit: 10, dispatch: f };
          f((0, ee.Kf)(e));
        }, [f, se]);
        const me = (0, z.mN)({ resolver: (0, N.t)(F), defaultValues: ve }),
          {
            handleSubmit: xe,
            formState: { isSubmitting: be, errors: ge },
            reset: Ae,
            register: je,
            watch: _e,
          } = me,
          Se = _e('lab_amount'),
          Ce = () => {
            Ae(ve);
          },
          fe = xe(async (e) => {
            var l;
            const o =
              null !== j && void 0 !== j && j._id
                ? {
                    state: {
                      ...e,
                      total_amount: Se,
                      school: j.school._id,
                      lab_model: j.lab_model._id,
                    },
                    subscriptionId: j._id,
                  }
                : {
                    state: {
                      ...e,
                      total_amount: Se,
                      school: null === te || void 0 === te ? void 0 : te.value,
                      lab_model:
                        null === re || void 0 === re || null === (l = re.lab_model) || void 0 === l
                          ? void 0
                          : l._id,
                    },
                  };
            L(o), k(!0);
          }),
          we = (0, ie.jsxs)(ie.Fragment, {
            children: [
              (0, ie.jsx)(r.A, {
                sx: { width: '100%', marginBottom: '15px' },
                spacing: 2,
                children:
                  E.message &&
                  (0, ie.jsx)(V.A, {
                    severity: 'error',
                    children: null === E || void 0 === E ? void 0 : E.message,
                  }),
              }),
              null !== j && void 0 !== j && j._id
                ? (0, ie.jsx)(r.A, {
                    mb: '24px',
                    children: (0, ie.jsx)(H.A, {
                      name: 'school',
                      value:
                        (null === j || void 0 === j || null === (o = j.school) || void 0 === o
                          ? void 0
                          : o.name) || '',
                      label: 'School',
                      disabled: !0,
                    }),
                  })
                : (0, ie.jsx)(r.A, {
                    spacing: 2,
                    direction: 'row',
                    mb: '24px',
                    children: (0, ie.jsx)(K.A, {
                      id: 'partner-select-demo',
                      sx: { width: '100%' },
                      options: pe,
                      autoHighlight: !0,
                      getOptionLabel: (e) => e.label,
                      isOptionEqualToValue: (e, l) => e.value === l.value,
                      renderOption: (e, l) =>
                        (0, ie.jsx)(Z.A, {
                          component: 'li',
                          sx: { '& > img': { mr: 2, flexShrink: 0 } },
                          ...e,
                          children: null === l || void 0 === l ? void 0 : l.label,
                        }),
                      value: te,
                      onChange: (e, l) => {
                        ae({
                          value: (null === l || void 0 === l ? void 0 : l.value) || '',
                          label: (null === l || void 0 === l ? void 0 : l.label) || '',
                        });
                      },
                      renderInput: (e) =>
                        (0, ie.jsx)(H.A, {
                          ...e,
                          label: 'School',
                          required: !0,
                          onChange: he,
                          inputProps: { ...e.inputProps },
                          size: 'medium',
                        }),
                    }),
                  }),
              (null === re || void 0 === re || null === (i = re.lab_model) || void 0 === i
                ? void 0
                : i._id) &&
                (0, ie.jsx)(r.A, {
                  mb: '24px',
                  children: (0, ie.jsx)(H.A, {
                    name: 'lab_model',
                    value:
                      (null === re || void 0 === re || null === (n = re.lab_model) || void 0 === n
                        ? void 0
                        : n.title) || '',
                    label: 'Lab Model',
                    disabled: !0,
                  }),
                }),
              (0, ie.jsxs)(r.A, {
                spacing: 2,
                direction: 'row',
                mb: '24px',
                children: [
                  (0, ie.jsx)(H.A, {
                    name: 'start_date',
                    label: 'Start Date',
                    type: 'date',
                    sx: { width: '50%' },
                    ...je('start_date', { required: { value: !0 } }),
                    error: !(null === ge || void 0 === ge || !ge.start_date),
                    helperText:
                      null === ge || void 0 === ge || null === (s = ge.start_date) || void 0 === s
                        ? void 0
                        : s.message,
                    size: 'medium',
                    InputProps: {
                      startAdornment: (0, ie.jsx)($.A, {
                        position: 'start',
                        children: (0, ie.jsx)(B.Z5, {}),
                      }),
                    },
                  }),
                  (0, ie.jsx)(H.A, {
                    name: 'end_date',
                    label: 'End Date',
                    type: 'date',
                    sx: { width: '50%' },
                    ...je('end_date', { required: { value: !0 } }),
                    error: !(null === ge || void 0 === ge || !ge.end_date),
                    helperText:
                      null === ge || void 0 === ge || null === (d = ge.end_date) || void 0 === d
                        ? void 0
                        : d.message,
                    size: 'medium',
                    InputProps: {
                      startAdornment: (0, ie.jsx)($.A, {
                        position: 'start',
                        children: (0, ie.jsx)(B.Z5, {}),
                      }),
                    },
                  }),
                ],
              }),
              (null === re || void 0 === re || null === (u = re.lab_model) || void 0 === u
                ? void 0
                : u._id) &&
                (0, ie.jsx)(r.A, {
                  mb: '24px',
                  children: (0, ie.jsx)(H.A, {
                    name: 'lab_model',
                    value:
                      (null === re || void 0 === re || null === (v = re.lab_model) || void 0 === v
                        ? void 0
                        : v.title) || '',
                    label: 'Lab Model',
                    disabled: !0,
                  }),
                }),
              (null === re || void 0 === re || null === (p = re.lab_model) || void 0 === p
                ? void 0
                : p._id) &&
                (0, ie.jsxs)(r.A, {
                  spacing: 2,
                  direction: 'row',
                  mb: '24px',
                  children: [
                    (0, ie.jsx)(le.o3, {
                      name: 'lab_amount',
                      type: 'number',
                      label: 'Lab Amount',
                      value:
                        (null === re || void 0 === re || null === (h = re.lab_model) || void 0 === h
                          ? void 0
                          : h.lab_cost) || '',
                      disabled: !0,
                    }),
                    (0, ie.jsx)(le.o3, {
                      disabled: !0,
                      name: 'total_amount',
                      type: 'number',
                      label: 'Total Amount',
                      value:
                        (null === re ||
                        void 0 === re ||
                        null === (m = re.lab_model) ||
                        void 0 === m ||
                        null === (x = m.offer_price) ||
                        void 0 === x
                          ? void 0
                          : x.toFixed(2)) ||
                        (null === re || void 0 === re || null === (b = re.lab_model) || void 0 === b
                          ? void 0
                          : b.price),
                    }),
                  ],
                }),
            ],
          });
        return (0, ie.jsxs)('div', {
          children: [
            (0, ie.jsxs)(J.A, {
              fullScreen: w,
              open: g,
              onClose: M,
              'aria-labelledby': 'responsive-dialog-title',
              children: [
                (0, ie.jsx)(X.A, {
                  id: 'responsive-dialog-title',
                  children: null !== j && void 0 !== j && j._id ? 'Update' : 'Create',
                }),
                (0, ie.jsx)(G.A, {
                  sx: { minWidth: '450px' },
                  children: (0, ie.jsxs)(oe.A, {
                    methods: me,
                    onSubmit: fe,
                    children: [
                      we,
                      (0, ie.jsx)(r.A, {
                        direction: 'column',
                        children: (0, ie.jsx)(Q.A, {
                          sx: { mt: 2, p: 0, py: 5 },
                          children: (0, ie.jsxs)(r.A, {
                            direction: 'row',
                            spacing: 1,
                            children: [
                              (0, ie.jsx)(W.A, {
                                sx: { color: 'white', padding: '5px 20px' },
                                size: 'medium',
                                type: 'submit',
                                variant: 'contained',
                                color: 'primary',
                                loading: be,
                                autoFocus: !0,
                                children: null !== j && void 0 !== j && j._id ? 'Update' : 'Create',
                              }),
                              (0, ie.jsx)(c.A, { size: 'medium', onClick: M, children: 'Cancel' }),
                            ],
                          }),
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
            (0, ie.jsxs)(J.A, {
              open: y,
              onClose: () => k(!1),
              'aria-labelledby': 'confirm-dialog-title',
              children: [
                (0, ie.jsx)(X.A, { id: 'confirm-dialog-title', children: 'Confirm Subscription' }),
                (0, ie.jsx)(G.A, {
                  children: (0, ie.jsx)(V.A, {
                    severity: 'warning',
                    sx: { mt: 2, mb: 2 },
                    children:
                      'Subscription can\u2019t be updated or deleted later. Confirm the details.',
                  }),
                }),
                (0, ie.jsxs)(Q.A, {
                  children: [
                    (0, ie.jsx)(c.A, {
                      onClick: () => {
                        k(!1), L(null);
                      },
                      children: 'Cancel',
                    }),
                    (0, ie.jsx)(W.A, {
                      onClick: () => {
                        if (!D) return;
                        const e = {
                          ...D,
                          dispatch: f,
                          handleClose: M,
                          handleClear: Ce,
                          subscriptionPage: S,
                        };
                        null !== j && void 0 !== j && j._id ? f((0, P.rR)(e)) : f((0, P.yE)(e)),
                          k(!1),
                          L(null);
                      },
                      color: 'primary',
                      variant: 'contained',
                      loading: I,
                      autoFocus: !0,
                      children: 'Confirm',
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      var te = o(26353),
        ae = o(94496),
        se = o(19042),
        de = o(16236);
      function re(e) {
        let {
          row: l,
          selected: o,
          onSelectRow: i,
          onViewRow: n,
          onEditRow: a,
          onDeleteRow: s,
          loading: d,
          colSpan: r,
          index: c,
          page: v,
          rowsPerPage: p,
          subscriptionPage: h,
        } = e;
        const {
            createdAt: m,
            school: x,
            lab_model: b,
            start_date: g,
            end_date: A,
            total_amount: _,
            payment_status: f,
          } = l,
          w = (0, t.wA)();
        return (0, ie.jsx)(ie.Fragment, {
          children: (0, ie.jsxs)(S.A, {
            hover: !0,
            selected: o,
            children: [
              (0, ie.jsx)(C.A, {
                children: (0, ie.jsx)(ae.A, {
                  sx: { textTransform: 'capitalize', marginLeft: '5px' },
                  variant: 'caption',
                  children: (v - 1) * p + c + 1,
                }),
              }),
              (0, ie.jsx)(C.A, {
                children: (0, ie.jsx)(te.A, {
                  primary: (0, j.ts)(m),
                  secondary: (0, j.qi)(m),
                  primaryTypographyProps: { typography: 'body2', noWrap: !0 },
                  secondaryTypographyProps: { mt: 0.5, component: 'span', typography: 'caption' },
                }),
              }),
              (0, ie.jsx)(C.A, {
                align: 'start',
                children: null === x || void 0 === x ? void 0 : x.name,
              }),
              (0, ie.jsx)(C.A, {
                align: 'start',
                children: null === b || void 0 === b ? void 0 : b.title,
              }),
              (0, ie.jsx)(C.A, { align: 'start', children: (0, j.ts)(g) }),
              (0, ie.jsx)(C.A, { align: 'start', children: (0, j.ts)(A) }),
              (0, ie.jsx)(C.A, { align: 'center', children: _ }),
              (0, ie.jsx)(C.A, {
                align: 'start',
                children:
                  'paid' === f
                    ? (0, ie.jsx)(de.A, {
                        variant: 'soft',
                        color: 'paid' === f ? 'success' : 'error',
                        children: f,
                      })
                    : (0, ie.jsx)(u.A, {
                        title: 'Change Payment Status',
                        arrow: !0,
                        children: (0, ie.jsx)(se.A, {
                          color: 'success',
                          checked: 'paid' === f,
                          onChange: (e, o) => {
                            const i = {
                              state: { payment_status: o ? 'paid' : 'unpaid' },
                              subscriptionId: null === l || void 0 === l ? void 0 : l._id,
                              subscriptionPage: h,
                              dispatch: w,
                            };
                            w((0, P.LA)(i));
                          },
                        }),
                      }),
              }),
            ],
          }),
        });
      }
      var ce = o(84575),
        ue = o(94814),
        ve = o(29013),
        pe = o(90310),
        he = o(40360),
        me = o(73329),
        xe = o(40846);
      function be(e) {
        let {
          filters: l,
          onFilters: o,
          setSelectedLabModelId: i,
          selectedLabModelId: n,
          isSearchAvailable: s,
          dateFilter: d,
          saleStatus: c,
          setSaleStatus: u,
          selectedLabModel: v,
          setSelectedLabModel: p,
          setSelectedSchool: h,
          setSelectedExam: m,
          paymentStatus: x,
          setPaymentStatus: b,
        } = e;
        const g = (0, xe.f)(),
          A = (0, t.wA)(),
          j = (0, ce.u)(),
          {
            labModelList: _,
            schoolList: S,
            subscriptionCount: C,
          } = (0, t.d4)((e) => {
            var l;
            return {
              labModelList: e.labModel.labModel,
              schoolList: e.school.school,
              subscriptionCount:
                null === (l = e.subscription.subscriptions) || void 0 === l
                  ? void 0
                  : l.subscriptionsCount,
            };
          }),
          [f, w] = (0, a.useState)(''),
          [y, P] = (0, a.useState)(''),
          D = null === d || void 0 === d ? void 0 : d.state,
          L = null === d || void 0 === d ? void 0 : d.setState,
          M = (0, a.useCallback)(
            (e) => {
              o('name', e.target.value);
            },
            [o]
          ),
          I = (e) => {
            P(e.target.value);
          },
          E = [
            { label: 'All', value: '' },
            ...((null === _ || void 0 === _ ? void 0 : _.labModels) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ];
        (0, a.useEffect)(() => {
          const e = { page: 1, search: y, limit: 10, dispatch: A };
          A((0, me.mf)(e));
        }, [A, y]),
          (0, a.useEffect)(() => {
            const e = { page: 1, search: f, dispatch: A, limit: 10 };
            A((0, ee.Kf)(e));
          }, [A, f]);
        const R = [
            { label: 'All', value: '' },
            ...((null === S || void 0 === S ? void 0 : S.schools) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          F = (e) => {
            w(e.target.value);
          },
          Y = [
            {
              value: '',
              label: 'All',
              color: 'default',
              count: (null === C || void 0 === C ? void 0 : C.allSubscriptionsCount) || 0,
            },
            {
              value: 'paid',
              label: 'Paid',
              color: 'success',
              count: (null === C || void 0 === C ? void 0 : C.paidSubscriptionsCount) || 0,
            },
            {
              value: 'unpaid',
              label: 'Unpaid',
              color: 'error',
              count: (null === C || void 0 === C ? void 0 : C.unpaidSubscriptionsCount) || 0,
            },
          ];
        return (0, ie.jsxs)(ie.Fragment, {
          children: [
            (0, ie.jsxs)(r.A, {
              spacing: 2,
              m: 2,
              direction: 'row',
              children: [
                s &&
                  (0, ie.jsx)(H.A, {
                    fullWidth: !0,
                    className: 'small-select',
                    value: l.name,
                    onChange: M,
                    placeholder: 'Search',
                    sx: { width: '30%' },
                    InputProps: {
                      startAdornment: (0, ie.jsx)($.A, {
                        position: 'start',
                        children: (0, ie.jsx)(k.A, {
                          icon: 'eva:search-fill',
                          sx: { color: 'text.disabled' },
                        }),
                      }),
                    },
                  }),
                (0, ie.jsx)(K.A, {
                  id: 'partnerType-select-demo',
                  sx: { width: 300 },
                  options: R,
                  autoHighlight: !0,
                  size: 'small',
                  className: 'small-select',
                  getOptionLabel: (e) => e.label,
                  onChange: (e, l) => {
                    h({
                      value: (null === l || void 0 === l ? void 0 : l.value) || '',
                      label: (null === l || void 0 === l ? void 0 : l.label) || '',
                    });
                  },
                  renderOption: (e, l) =>
                    (0, ie.jsx)(Z.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: l.label,
                    }),
                  renderInput: (e) =>
                    (0, ie.jsx)(H.A, {
                      ...e,
                      label: 'School ',
                      onChange: F,
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
                (0, ie.jsx)(K.A, {
                  id: 'labModel-select-demo',
                  sx: { width: 300 },
                  options: E,
                  autoHighlight: !0,
                  getOptionLabel: (e) => e.label,
                  onChange: (e, l) => {
                    p({
                      value: (null === l || void 0 === l ? void 0 : l.value) || '',
                      label: (null === l || void 0 === l ? void 0 : l.label) || '',
                    });
                  },
                  className: 'small-select',
                  renderOption: (e, l) =>
                    (0, ie.jsx)(Z.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: l.label,
                    }),
                  renderInput: (e) =>
                    (0, ie.jsx)(H.A, {
                      ...e,
                      label: 'Lab Model',
                      onChange: I,
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
              ],
            }),
            (0, ie.jsxs)(r.A, {
              spacing: 2,
              m: 2,
              direction: 'row',
              justifyContent: 'space-between',
              children: [
                (0, ie.jsx)(ve.A, {
                  value: x,
                  onChange: (e, l) => {
                    b(l);
                  },
                  sx: {
                    px: 2.5,
                    boxShadow: `inset 0 -2px 0 0 ${(0, pe.X4)(j.palette.grey[500], 0.08)}`,
                  },
                  children:
                    null === Y || void 0 === Y
                      ? void 0
                      : Y.map((e) =>
                          (0, ie.jsx)(
                            he.A,
                            {
                              value: e.value,
                              label: e.label,
                              iconPosition: 'end',
                              icon: (0, ie.jsx)(de.A, { color: e.color, children: e.count }),
                            },
                            e.value
                          )
                        ),
                }),
                (0, ie.jsxs)(r.A, {
                  flexDirection: 'row',
                  lg: 6,
                  children: [
                    (0, ie.jsx)(H.A, {
                      name: 'date',
                      label: 'From Date',
                      sx: { width: '100%', mr: 2 },
                      size: 'small',
                      type: 'date',
                      variant: 'filled',
                      inputProps: { maxLength: 4 },
                      InputLabelProps: { shrink: !0 },
                      onChange: (e) => L({ ...D, from: e.target.value }),
                    }),
                    (0, ie.jsx)(H.A, {
                      name: 'date',
                      label: 'To Date',
                      sx: { width: '100%' },
                      size: 'small',
                      type: 'date',
                      variant: 'filled',
                      InputLabelProps: { shrink: !0 },
                      onChange: (e) => L({ ...D, to: e.target.value }),
                    }),
                  ],
                }),
              ],
            }),
            (0, ie.jsxs)(xe.A, {
              open: g.open,
              onClose: g.onClose,
              arrow: 'right-top',
              sx: { width: 140 },
              children: [
                (0, ie.jsxs)(ue.A, {
                  onClick: () => {
                    g.onClose();
                  },
                  children: [
                    (0, ie.jsx)(k.A, { icon: 'solar:printer-minimalistic-bold' }),
                    'Print',
                  ],
                }),
                (0, ie.jsxs)(ue.A, {
                  onClick: () => {
                    g.onClose();
                  },
                  children: [(0, ie.jsx)(k.A, { icon: 'solar:import-bold' }), 'Import'],
                }),
                (0, ie.jsxs)(ue.A, {
                  onClick: () => {
                    g.onClose();
                  },
                  children: [(0, ie.jsx)(k.A, { icon: 'solar:export-bold' }), 'Export'],
                }),
              ],
            }),
          ],
        });
      }
      function ge() {
        var e, l, o;
        const Y = (0, t.wA)(),
          O = (0, M.Mp)(),
          T = (0, b.rd)(),
          z = (0, R.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          N = (0, A.C)(),
          { isCreateAllowed: W } = (0, y.J)('SUBSCRIPTION'),
          [U, B] = (0, a.useState)(''),
          {
            loading: q,
            ExcelData: V,
            subscriptions: H,
          } = (0, t.d4)((e) => ({
            loading: e.subscription.loading,
            ExcelData: e.excel.ExcelData,
            subscriptions: e.subscription.subscriptions,
          })),
          K = 'subscription',
          Z = sessionStorage.getItem(`rowsPerPage_${K}`),
          [$, J] = (0, a.useState)(!1),
          [X, G] = (0, a.useState)(!1),
          [Q, ee] = (0, a.useState)({}),
          [le, oe] = (0, a.useState)(''),
          [te, ae] = (0, a.useState)(),
          [se, de] = (0, a.useState)({ from: '', to: '' }),
          [ce, ue] = (0, a.useState)(''),
          [ve, pe] = (0, a.useState)([]),
          he = null === H || void 0 === H ? void 0 : H.total,
          me = [
            { id: '', label: 'No.' },
            { id: 'createDate', label: 'Date' },
            { id: 'school', label: 'School' },
            { id: 'lab_model', label: 'Lab Model' },
            { id: 'start_date', label: 'Start Date' },
            { id: 'end_date', label: 'End Date' },
            { id: 'total_amount', label: 'Total Amount' },
            { id: 'payment_status', label: 'Payment Status' },
          ];
        (0, a.useEffect)(() => {
          const e = {
            page: z.page + 1,
            search: te || '',
            limit: Z || z.rowsPerPage,
            school: null === U || void 0 === U ? void 0 : U.value,
            labModel: null === ce || void 0 === ce ? void 0 : ce.value,
            payment: le,
            sortDate: se,
            dispatch: Y,
          };
          Y((0, P.N5)(e));
        }, [
          Y,
          te,
          z.page,
          z.rowsPerPage,
          Z,
          null === U || void 0 === U ? void 0 : U.value,
          null === ce || void 0 === ce ? void 0 : ce.value,
          le,
          se,
        ]),
          (0, a.useEffect)(() => {
            pe(null === H || void 0 === H ? void 0 : H.subscriptions);
          }, [H]);
        const xe = (0, j.dS)(se.from, se.to),
          ge = () => {
            G(!1);
          },
          Ae = (0, a.useCallback)(
            (e) => {
              T.push(g.f.dashboard.invoice.details(e));
            },
            [T]
          ),
          je = (0, i.map)(null === V || void 0 === V ? void 0 : V.schools, (e, l) => {
            var o, i;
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
              partner:
                null === e || void 0 === e || null === (i = e.partner) || void 0 === i
                  ? void 0
                  : i.name,
            };
          });
        return (0, ie.jsxs)(ie.Fragment, {
          children: [
            (0, ie.jsx)(_.t, { title: 'Subscription' }),
            $ &&
              (0, ie.jsx)(ne, {
                setOpen: J,
                open: $,
                isUpdate: Q,
                setSubscriptionData: ee,
                subscriptionPage: z.page + 1,
              }),
            (0, ie.jsx)(F.A, {
              onConfirmClick: () => {
                const e = {
                  dispatch: Y,
                  subscriptionId: null === Q || void 0 === Q ? void 0 : Q._id,
                  handleCloseDeleteDialog: ge,
                  subscriptionPage: z.page + 1,
                };
                Y((0, P.N1)(e));
              },
              setOpen: G,
              open: X,
              title: 'Subscription',
            }),
            (0, ie.jsxs)(v.A, {
              maxWidth: !O.themeStretch && 'xl',
              children: [
                (0, ie.jsx)(I.A, {
                  heading: 'Subscriptions',
                  links: [
                    { name: 'Dashboard', href: g.f.dashboard.root },
                    { name: 'Subscription' },
                  ],
                  action: (0, ie.jsxs)(r.A, {
                    flexDirection: 'row',
                    spacing: 2,
                    alignItems: 'center',
                    children: [
                      V &&
                        (null === V || void 0 === V ? void 0 : V.schools) &&
                        (null === V || void 0 === V || null === (e = V.schools) || void 0 === e
                          ? void 0
                          : e.length) > 0 &&
                        (0, ie.jsx)(c.A, {
                          sx: {
                            borderRadius: '8px',
                            padding: '6px 16px',
                            fontSize: '14px',
                            backgroundColor: '#fda92d',
                            ':hover': { backgroundColor: '#B66816' },
                          },
                          children: (0, ie.jsxs)(n.CSVLink, {
                            data: je,
                            headers: [
                              { label: 'sl', key: 'sl' },
                              { label: 'Name', key: 'name' },
                              { label: 'Partner Code', key: 'partner_code' },
                              { label: 'Phone', key: 'phone' },
                              { label: 'Email', key: 'email' },
                              { label: 'Lab Model', key: 'lab_model' },
                              { label: 'Partner', key: 'partner' },
                            ],
                            filename: 'School-List.csv',
                            style: {
                              textDecoration: 'none',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                            },
                            children: [
                              (0, ie.jsx)(x.A, { sx: { marginRight: '5px' } }),
                              ' Download (',
                              null === V || void 0 === V ? void 0 : V.schools.length,
                              ')',
                            ],
                          }),
                        }),
                      W &&
                        (0, ie.jsx)(c.A, {
                          onClick: () => J(!0),
                          variant: 'contained',
                          startIcon: (0, ie.jsx)(k.A, { icon: 'mingcute:add-line' }),
                          children: 'Add Subscription',
                        }),
                    ],
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, ie.jsxs)(s.A, {
                  children: [
                    (0, ie.jsx)(be, {
                      filters: 'all',
                      isSearchAvailable: !0,
                      selectedLabModel: ce,
                      setSelectedLabModel: ue,
                      setSelectedSchool: B,
                      onFilters: (e, l) => ae(l),
                      dateError: xe,
                      dateFilter: { state: se, setState: de },
                      paymentStatus: le,
                      setPaymentStatus: oe,
                    }),
                    (0, ie.jsxs)(m.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: [
                        (0, ie.jsx)(R.Uv, {
                          dense: z.dense,
                          numSelected:
                            null === (l = z.selected) || void 0 === l ? void 0 : l.length,
                          rowCount: null === ve || void 0 === ve ? void 0 : ve.length,
                          onSelectAllRows: (e) => {
                            z.onSelectAllRows(
                              e,
                              ve.map((e) => e.id)
                            );
                          },
                          action: (0, ie.jsxs)(r.A, {
                            direction: 'row',
                            children: [
                              (0, ie.jsx)(u.A, {
                                title: 'Sent',
                                children: (0, ie.jsx)(h.A, {
                                  color: 'primary',
                                  children: (0, ie.jsx)(k.A, { icon: 'iconamoon:send-fill' }),
                                }),
                              }),
                              (0, ie.jsx)(u.A, {
                                title: 'Download',
                                children: (0, ie.jsx)(h.A, {
                                  color: 'primary',
                                  children: (0, ie.jsx)(k.A, { icon: 'eva:download-outline' }),
                                }),
                              }),
                              (0, ie.jsx)(u.A, {
                                title: 'Print',
                                children: (0, ie.jsx)(h.A, {
                                  color: 'primary',
                                  children: (0, ie.jsx)(k.A, {
                                    icon: 'solar:printer-minimalistic-bold',
                                  }),
                                }),
                              }),
                              (0, ie.jsx)(u.A, {
                                title: 'Delete',
                                children: (0, ie.jsx)(h.A, {
                                  color: 'primary',
                                  onClick: N.onTrue,
                                  children: (0, ie.jsx)(k.A, {
                                    icon: 'solar:trash-bin-trash-bold',
                                  }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, ie.jsx)(D.A, {
                          children: (0, ie.jsxs)(d.A, {
                            size: z.dense ? 'small' : 'medium',
                            sx: { minWidth: 800 },
                            children: [
                              (0, ie.jsx)(R.er, {
                                order: z.order,
                                orderBy: z.orderBy,
                                headLabel: me,
                                rowCount: null === ve || void 0 === ve ? void 0 : ve.length,
                                numSelected:
                                  null === (o = z.selected) || void 0 === o ? void 0 : o.length,
                                onSort: z.onSort,
                              }),
                              q
                                ? (0, ie.jsx)(p.A, {
                                    children: (0, ie.jsx)(S.A, {
                                      children: (0, ie.jsx)(C.A, {
                                        align: 'center',
                                        colSpan: 12,
                                        sx: { py: 3 },
                                        children: (0, ie.jsx)(f.A, {
                                          sx: { textAlign: 'center' },
                                          children: (0, ie.jsx)(w.A, { color: 'warning' }),
                                        }),
                                      }),
                                    }),
                                  })
                                : (0, ie.jsx)(p.A, {
                                    children: (ve || []).map((e, l) => {
                                      var o;
                                      return (0, ie.jsx)(
                                        re,
                                        {
                                          row: e,
                                          index: l,
                                          page: z.page + 1,
                                          rowsPerPage: Z || z.rowsPerPage || 5,
                                          selected:
                                            null === z ||
                                            void 0 === z ||
                                            null === (o = z.selected) ||
                                            void 0 === o
                                              ? void 0
                                              : o.includes(e.id),
                                          onSelectRow: () => z.onSelectRow(e.id),
                                          onViewRow: () => Ae(e.id),
                                          onEditRow: () => {
                                            return (l = e), J(!0), void ee(l);
                                            var l;
                                          },
                                          onDeleteRow: () => (ee(e), void G(!0)),
                                          loading: q,
                                          colSpan:
                                            null === me || void 0 === me ? void 0 : me.length,
                                          subscriptionPage: z.page + 1,
                                        },
                                        e.id
                                      );
                                    }),
                                  }),
                            ],
                          }),
                        }),
                        he <= 0 &&
                          (0, ie.jsx)(E.A, { filled: !0, title: 'No Data', sx: { py: 10 } }),
                      ],
                    }),
                    (0, ie.jsx)(R.We, {
                      count: he || 0,
                      page: z.page,
                      rowsPerPage: z.rowsPerPage || Z || 5,
                      onPageChange: z.onChangePage,
                      onRowsPerPageChange: z.onChangeRowsPerPage,
                      dense: z.dense,
                      onChangeDense: z.onChangeDense,
                      identifier: K,
                    }),
                  ],
                }),
              ],
            }),
            (0, ie.jsx)(L.T, {
              open: N.value,
              onClose: N.onFalse,
              title: 'Delete',
              content: (0, ie.jsxs)(ie.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, ie.jsxs)('strong', { children: [' ', z.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, ie.jsx)(c.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  N.onFalse();
                },
                children: 'Delete',
              }),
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
        t = o(4219),
        a = o(35316),
        s = o(29347),
        d = o(49633),
        r = o(70579);
      function c(e) {
        let {
          open: l,
          setOpen: o,
          onClose: c,
          content: u,
          onConfirmClick: v,
          title: p,
          loading: h,
        } = e;
        return (0, r.jsxs)(n.A, {
          open: l,
          onClose: c,
          'aria-labelledby': 'confirm-dialog-title',
          maxWidth: 'sm',
          fullWidth: !0,
          children: [
            (0, r.jsx)(t.A, { id: 'confirm-dialog-title', children: p || 'Confirm Action' }),
            (0, r.jsx)(a.A, { children: u || 'Are you sure you want to proceed' }),
            (0, r.jsxs)(s.A, {
              children: [
                (0, r.jsx)(d.A, { onClick: c, children: 'Cancel' }),
                (0, r.jsx)(i.A, {
                  loading: h,
                  onClick: v,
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
  },
]);
//# sourceMappingURL=4333.5c9b6158.chunk.js.map
