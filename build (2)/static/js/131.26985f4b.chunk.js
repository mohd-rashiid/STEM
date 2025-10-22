'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [131],
  {
    131: (e, l, o) => {
      o.r(l), o.d(l, { default: () => Ae });
      var i = o(79456),
        n = o(65043),
        t = o(12110),
        s = o(71806),
        a = o(74600),
        r = o(49633),
        d = o(77739),
        c = o(19252),
        u = o(73460),
        v = o(71716),
        x = o(79650),
        h = o(67132),
        p = o(22590),
        m = o(59229),
        j = o(84575),
        A = o(29013),
        g = o(90310),
        b = o(40360),
        w = o(96446),
        C = o(94814),
        f = o(68738),
        y = o(39652),
        S = o(8555),
        _ = o(97334),
        k = o(69805),
        D = o(11177),
        P = o(30743),
        E = o(16236),
        T = o(77804),
        I = o(69600),
        R = o(94857),
        F = o(40846),
        L = o(70074),
        z = o(29070),
        O = o(83858),
        W = o(67580),
        B = o(7805),
        U = o(39336),
        V = o(94496),
        q = o(26353),
        N = o(26487),
        Y = o(19042),
        $ = o(13877),
        M = o(73216),
        G = o(73705),
        H = o(70579);
      function X(e) {
        let {
          row: l,
          selected: o,
          onSelectRow: n,
          onViewRow: t,
          onEditRow: s,
          onDeleteRow: a,
          loading: c,
          colSpan: u,
          handleEditClick: x,
          index: h,
          page: j,
          rowsPerPage: A,
          isDetailsReadAllowed: g,
          isUpdateAllowed: b,
          isDeleteAllowed: w,
        } = e;
        const {
            title: S,
            createdAt: _,
            description: k,
            exam_type: P,
            _id: E,
            is_active: I,
            is_time_limited: R,
            duration: z,
          } = l,
          O = (0, i.wA)(),
          W = (0, m.C)(),
          B = (0, F.f)(),
          { role: X } = (0, $.B)(),
          J = (0, M.Zp)();
        console.log(X);
        return (0, H.jsxs)(H.Fragment, {
          children: [
            (0, H.jsxs)(f.A, {
              hover: !0,
              selected: o,
              children: [
                (0, H.jsx)(y.A, {
                  children: (0, H.jsx)(V.A, {
                    sx: { textTransform: 'capitalize', marginLeft: '5px' },
                    variant: 'caption',
                    children: (j - 1) * A + h + 1,
                  }),
                }),
                (0, H.jsx)(y.A, {
                  children: (0, H.jsx)(q.A, {
                    primary: (0, G.ts)(_),
                    secondary: (0, G.qi)(_),
                    primaryTypographyProps: { typography: 'body2', noWrap: !0 },
                    secondaryTypographyProps: { mt: 0.5, component: 'span', typography: 'caption' },
                  }),
                }),
                (0, H.jsx)(y.A, { children: S }),
                (0, H.jsx)(y.A, {
                  children: (0, H.jsx)(N.A, {
                    label: P,
                    variant: 'outlined',
                    color:
                      ((e) => {
                        switch (e) {
                          case 'school':
                            return 'success';
                          case 'course':
                            return 'warning';
                          case 'common':
                            return 'secondary';
                          default:
                            return 'default';
                        }
                      })(P) || 'default',
                  }),
                }),
                (0, H.jsx)(y.A, {
                  children: (0, H.jsx)(Y.A, {
                    checked: I,
                    onChange: (e, o) => {
                      var i;
                      const n = {
                        state: {
                          ...l,
                          is_active: o,
                          course:
                            null === l || void 0 === l || null === (i = l.course) || void 0 === i
                              ? void 0
                              : i._id,
                        },
                        ExamId: null === l || void 0 === l ? void 0 : l._id,
                        dispatch: O,
                      };
                      O((0, D.jE)(n));
                    },
                  }),
                }),
                (0, H.jsx)(y.A, {
                  children: (0, H.jsx)(Y.A, {
                    checked: R,
                    onChange: (e, o) => {
                      var i;
                      const n = {
                        state: {
                          ...l,
                          is_time_limited: o,
                          course:
                            null === l || void 0 === l || null === (i = l.course) || void 0 === i
                              ? void 0
                              : i._id,
                        },
                        ExamId: null === l || void 0 === l ? void 0 : l._id,
                        dispatch: O,
                      };
                      O((0, D.jE)(n));
                    },
                  }),
                }),
                (0, H.jsx)(y.A, { children: null !== z && void 0 !== z ? z : '___' }),
                (0, H.jsx)(y.A, { children: k }),
                (0, H.jsx)(y.A, {
                  align: 'right',
                  sx: { px: 1 },
                  children: (0, H.jsx)(v.A, {
                    color: B.open ? 'inherit' : 'default',
                    onClick: B.onOpen,
                    children: (0, H.jsx)(T.A, { icon: 'eva:more-vertical-fill' }),
                  }),
                }),
              ],
            }),
            (0, H.jsxs)(F.A, {
              open: B.open,
              onClose: B.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: [
                (0, H.jsx)(d.A, {
                  title: g ? 'View Details' : "You don't have permission",
                  children: (0, H.jsx)('span', {
                    children: (0, H.jsxs)(C.A, {
                      disabled: !g,
                      onClick: () => {
                        return (e = E), void J(p.f.dashboard.exam_view(e), { state: e });
                        var e;
                      },
                      children: [(0, H.jsx)(T.A, { icon: 'solar:eye-bold' }), 'View'],
                    }),
                  }),
                }),
                (0, H.jsx)(d.A, {
                  title: b ? 'Edit' : "You don't have permission",
                  children: (0, H.jsx)('span', {
                    children: (0, H.jsxs)(C.A, {
                      disabled: !b,
                      onClick: () => x(l),
                      children: [(0, H.jsx)(T.A, { icon: 'solar:pen-bold' }), 'Edit'],
                    }),
                  }),
                }),
                (0, H.jsx)(U.A, { sx: { borderStyle: 'dashed' } }),
                (0, H.jsx)(d.A, {
                  title: w ? 'Delete' : "You don't have permission",
                  children: (0, H.jsx)('span', {
                    children: (0, H.jsxs)(C.A, {
                      disabled: !w,
                      onClick: () => {
                        W.onTrue(), B.onClose();
                      },
                      sx: { color: 'error.main' },
                      children: [(0, H.jsx)(T.A, { icon: 'solar:trash-bin-trash-bold' }), 'Delete'],
                    }),
                  }),
                }),
              ],
            }),
            (0, H.jsx)(L.T, {
              open: W.value,
              onClose: W.onFalse,
              title: 'Delete',
              content: `Are you sure want to delete '${S}' ?`,
              action: (0, H.jsx)(r.A, {
                variant: 'contained',
                color: 'error',
                onClick: () =>
                  ((e) => {
                    const l = { ExamId: e, dispatch: O };
                    O((0, D.Dt)(l)), W.onFalse();
                  })(E),
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      var J = o(80899),
        K = o(24858),
        Q = o(18403),
        Z = o(38246),
        ee = o(26240),
        le = o(30344),
        oe = o(78632),
        ie = o(17642),
        ne = o(5174),
        te = o(45376),
        se = o(67784),
        ae = o(83462),
        re = o(4219),
        de = o(35316),
        ce = o(1427),
        ue = o(77105);
      function ve(e) {
        let { open: l, setOpen: o, isUpdate: t, setOpenExamId: s } = e;
        const d = (0, ee.A)(),
          c = (0, le.A)(d.breakpoints.down('md')),
          [u, v] = (0, n.useState)(''),
          x = () => {
            o(!1), s({});
          },
          h = (0, i.wA)(),
          [p, m] = (0, n.useState)(),
          [j, A] = (0, n.useState)(''),
          { loading: g, courseList: b } = (0, i.d4)((e) => ({
            loading: e.country.loading,
            courseList: e.Course.course,
            error: e.country.error,
            stateList: e.address.state,
          })),
          f = J.Ik().shape({ title: J.Yj().required(), description: J.Yj(), duration: J.ai() }),
          y = (0, n.useMemo)(
            () =>
              null !== t && void 0 !== t && t._id
                ? {
                    title: (null === t || void 0 === t ? void 0 : t.title) || '',
                    description: (null === t || void 0 === t ? void 0 : t.description) || '',
                    duration: (null === t || void 0 === t ? void 0 : t.duration) || 0,
                    is_time_limited:
                      (null === t || void 0 === t ? void 0 : t.is_time_limited) || !1,
                  }
                : { title: '', description: '', duration: 0 },
            [
              null === t || void 0 === t ? void 0 : t._id,
              null === t || void 0 === t ? void 0 : t.title,
              null === t || void 0 === t ? void 0 : t.description,
              null === t || void 0 === t ? void 0 : t.duration,
              null === t || void 0 === t ? void 0 : t.is_time_limited,
            ]
          );
        (0, n.useEffect)(() => {
          var e;
          null !== t && void 0 !== t && t._id
            ? (m(
                null === t || void 0 === t || null === (e = t.course) || void 0 === e
                  ? void 0
                  : e._id
              ),
              v(null === t || void 0 === t ? void 0 : t.exam_type))
            : (m(''), v(''));
        }, [t]);
        const S = (0, K.mN)({ resolver: (0, Q.t)(f), defaultValues: y }),
          {
            reset: _,
            handleSubmit: k,
            formState: { isSubmitting: P, errors: E },
          } = S;
        console.log(E);
        const T = () => {
            _(y);
          },
          I = (0, n.useMemo)(() => {
            var e, l;
            return {
              label:
                (null === t || void 0 === t || null === (e = t.course) || void 0 === e
                  ? void 0
                  : e.title) || '',
              value:
                (null === t || void 0 === t || null === (l = t.course) || void 0 === l
                  ? void 0
                  : l._id) || '',
            };
          }, [t]);
        console.log(t);
        const R = k(async (e) => {
          var l;
          const o = {
              state: {
                ...e,
                exam_type: u,
                course: p || null,
                duration: null === e || void 0 === e ? void 0 : e.duration.toString(),
              },
              dispatch: h,
              handleClose: x,
              handleClear: T,
            },
            i = {
              state: {
                ...e,
                duration: null === e || void 0 === e ? void 0 : e.duration.toString(),
                exam_type: u,
                course:
                  p ||
                  (null === t || void 0 === t || null === (l = t.course) || void 0 === l
                    ? void 0
                    : l._id),
              },
              ExamId: null === t || void 0 === t ? void 0 : t._id,
              dispatch: h,
              handleClose: x,
              handleClear: T,
            };
          null !== t && void 0 !== t && t._id ? h((0, D.jE)(i)) : h((0, D.CB)(o)), x(), T();
        });
        (0, n.useEffect)(() => {
          const e = { page: 1, search: j, limit: 10, school: '', dispatch: h };
          h((0, ce.CC)(e));
        }, [h, j]);
        const F = (e) => {
            A(e.target.value);
          },
          L = [
            ...((null === b || void 0 === b ? void 0 : b.courses) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          z = (0, H.jsxs)(a.A, {
            spacing: 2.5,
            sx: { p: 1, px: 0 },
            children: [
              (0, H.jsx)(a.A, {
                spacing: 1.5,
                children: (0, H.jsxs)(oe.A, {
                  size: 'small',
                  className: 'small-select',
                  children: [
                    (0, H.jsx)(ie.A, {
                      sx: { backgroundColor: 'white' },
                      required: !0,
                      children: 'Exam Type',
                    }),
                    (0, H.jsx)(ne.A, {
                      value: u,
                      onChange: (e) => {
                        v(e.target.value);
                      },
                      children: [
                        { label: 'School', value: 'school' },
                        { label: 'Course', value: 'course' },
                        { label: 'Common', value: 'common' },
                      ].map((e) =>
                        (0, H.jsx)(
                          C.A,
                          {
                            title: null === e || void 0 === e ? void 0 : e.label,
                            value: e.value,
                            children: e.label,
                          },
                          e.value
                        )
                      ),
                    }),
                  ],
                }),
              }),
              'course' === u &&
                (0, H.jsx)(a.A, {
                  children: (0, H.jsx)(te.A, {
                    id: 'course-select-demo',
                    sx: { width: '100%' },
                    options: L,
                    autoHighlight: !0,
                    getOptionLabel: (e) => e.label,
                    defaultValue: I,
                    isOptionEqualToValue: (e, l) => e.value === l.value,
                    onChange: (e, l) => {
                      m((null === l || void 0 === l ? void 0 : l.value) || '');
                    },
                    renderOption: (e, l) =>
                      (0, H.jsx)(w.A, {
                        component: 'li',
                        sx: { '& > img': { mr: 2, flexShrink: 0 } },
                        ...e,
                        children: l.label,
                      }),
                    renderInput: (e) =>
                      (0, H.jsx)(se.A, {
                        ...e,
                        label: 'Course',
                        name: 'course',
                        onChange: F,
                        inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                      }),
                  }),
                }),
              (0, H.jsx)(a.A, {
                spacing: 1.5,
                children: (0, H.jsx)(ue.o3, {
                  name: 'title',
                  label: 'Title',
                  type: 'text',
                  required: !0,
                  placeholder: 'Title',
                }),
              }),
              (0, H.jsx)(a.A, {
                spacing: 1.5,
                children: (0, H.jsx)(ue.o3, {
                  name: 'description',
                  type: 'text',
                  placeholder: 'Description',
                  label: 'Description',
                  multiline: !0,
                  rows: 4,
                }),
              }),
              (0, H.jsxs)(a.A, {
                spacing: 1,
                flexDirection: 'row',
                alignItems: 'center',
                children: [
                  (0, H.jsx)(V.A, {
                    variant: 'caption',
                    color: 'GrayText',
                    children: 'Time Limited',
                  }),
                  (0, H.jsx)(ue.b8, { name: 'is_time_limited' }),
                ],
              }),
              (0, H.jsx)(a.A, {
                spacing: 1.5,
                children: (0, H.jsx)(ue.o3, {
                  name: 'duration',
                  label: 'Duration (in minutes)',
                  type: 'number',
                  placeholder: 'Duration',
                }),
              }),
              (0, H.jsxs)(a.A, {
                direction: 'row',
                justifyContent: 'end',
                spacing: 1,
                sx: { marginBottom: '1rem', alignItems: 'center' },
                children: [
                  (0, H.jsx)(r.A, { variant: 'outlined', onClick: x, children: 'Close' }),
                  (0, H.jsx)(Z.A, {
                    type: 'submit',
                    variant: 'contained',
                    size: 'medium',
                    loading: P || g,
                    sx: { color: 'white' },
                    color: 'warning',
                    children: 'Submit Form',
                  }),
                ],
              }),
            ],
          });
        return (0, H.jsx)('div', {
          children: (0, H.jsxs)(ae.A, {
            fullScreen: c,
            open: l,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, H.jsx)(re.A, {
                id: 'responsive-dialog-title',
                children: null !== t && void 0 !== t && t._id ? 'Update Exam' : 'Create Exam',
              }),
              (0, H.jsx)(de.A, {
                sx: { minWidth: '450px' },
                children: (0, H.jsx)(ue.Ay, { methods: S, onSubmit: R, children: z }),
              }),
            ],
          }),
        });
      }
      var xe = o(51787);
      function he(e) {
        let {
          filters: l,
          onFilters: o,
          isSearchAvailable: t,
          type: s,
          setType: r,
          setTypeLabel: d,
          setSelectedSchool: c,
          setSelectedCourse: u,
          dateFilter: v,
        } = e;
        const x = (0, F.f)(),
          [h, p] = (0, n.useState)(''),
          m = (0, i.wA)(),
          { courseList: j } = (0, i.d4)((e) => ({
            schoolList: e.school.school,
            courseList: e.Course.course,
          })),
          { role: A } = (0, $.B)(),
          g = (0, n.useCallback)(
            (e) => {
              o('name', e.target.value);
            },
            [o]
          ),
          { state: b, setState: f } = v,
          y = [
            { label: 'All', value: '' },
            ...((null === j || void 0 === j ? void 0 : j.courses) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          S = (e) => {
            p(e.target.value);
          };
        return (
          (0, n.useEffect)(() => {
            const e = { page: 1, search: h, limit: 10, school: '', dispatch: m };
            m((0, ce.CC)(e));
          }, [m, h]),
          (0, H.jsxs)(H.Fragment, {
            children: [
              (0, H.jsxs)(a.A, {
                spacing: 2,
                alignItems: { xs: 'flex-end', md: 'center' },
                justifyContent: 'end',
                direction: { xs: 'column', md: 'row' },
                sx: { p: 2.5, pr: { xs: 2.5, md: 1 } },
                children: [
                  'super_admin' === A &&
                    (0, H.jsx)(H.Fragment, {
                      children: (0, H.jsx)(a.A, {
                        lg: 3,
                        children: (0, H.jsx)(te.A, {
                          id: 'course-select-demo',
                          sx: { width: 250 },
                          options: y,
                          autoHighlight: !0,
                          size: 'small',
                          className: 'small-select',
                          getOptionLabel: (e) => e.label,
                          onChange: (e, l) => {
                            u(l || '');
                          },
                          renderOption: (e, l) =>
                            (0, H.jsx)(w.A, {
                              component: 'li',
                              sx: { '& > img': { mr: 2, flexShrink: 0 } },
                              ...e,
                              children: l.label,
                            }),
                          renderInput: (e) =>
                            (0, H.jsx)(se.A, {
                              ...e,
                              label: 'Course',
                              onChange: S,
                              inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                            }),
                        }),
                      }),
                    }),
                  (0, H.jsxs)(a.A, {
                    flexDirection: 'row',
                    lg: 4,
                    children: [
                      (0, H.jsx)(se.A, {
                        name: 'date',
                        label: 'From Date',
                        sx: { width: '100%', mr: 2 },
                        size: 'small',
                        type: 'date',
                        variant: 'filled',
                        inputProps: { maxLength: 4 },
                        InputLabelProps: { shrink: !0 },
                        onChange: (e) => f({ ...b, from: e.target.value }),
                      }),
                      (0, H.jsx)(se.A, {
                        name: 'date',
                        label: 'To Date',
                        sx: { width: '100%' },
                        size: 'small',
                        type: 'date',
                        variant: 'filled',
                        InputLabelProps: { shrink: !0 },
                        onChange: (e) => f({ ...b, to: e.target.value }),
                      }),
                    ],
                  }),
                  t &&
                    (0, H.jsx)(a.A, {
                      direction: 'row',
                      alignItems: 'center',
                      spacing: 2,
                      flexGrow: 1,
                      sx: { width: '100%' },
                      lg: 3,
                      children: (0, H.jsx)(se.A, {
                        fullWidth: !0,
                        className: 'small-select',
                        onChange: g,
                        placeholder: 'Search a Exam',
                        InputProps: {
                          startAdornment: (0, H.jsx)(xe.A, {
                            position: 'start',
                            children: (0, H.jsx)(T.A, {
                              icon: 'eva:search-fill',
                              sx: { color: 'text.disabled' },
                            }),
                          }),
                        },
                      }),
                    }),
                ],
              }),
              (0, H.jsxs)(F.A, {
                open: x.open,
                onClose: x.onClose,
                arrow: 'right-top',
                sx: { width: 140 },
                children: [
                  (0, H.jsxs)(C.A, {
                    onClick: () => {
                      x.onClose();
                    },
                    children: [
                      (0, H.jsx)(T.A, { icon: 'solar:printer-minimalistic-bold' }),
                      'Print',
                    ],
                  }),
                  (0, H.jsxs)(C.A, {
                    onClick: () => {
                      x.onClose();
                    },
                    children: [(0, H.jsx)(T.A, { icon: 'solar:import-bold' }), 'Import'],
                  }),
                  (0, H.jsxs)(C.A, {
                    onClick: () => {
                      x.onClose();
                    },
                    children: [(0, H.jsx)(T.A, { icon: 'solar:export-bold' }), 'Export'],
                  }),
                ],
              }),
            ],
          })
        );
      }
      var pe = o(67902);
      function me(e) {
        let { filters: l, onFilters: o, onResetFilters: i, results: n, ...t } = e;
        const s = (e) => {
          o(e);
        };
        return (0, H.jsxs)(a.A, {
          spacing: 1.5,
          ...t,
          children: [
            (0, H.jsxs)(w.A, {
              sx: { typography: 'body2' },
              children: [
                (0, H.jsx)('strong', { children: n }),
                (0, H.jsx)(w.A, {
                  component: 'span',
                  sx: { color: 'text.secondary', ml: 0.25 },
                  children: 'results found',
                }),
              ],
            }),
            (0, H.jsxs)(a.A, {
              flexGrow: 1,
              spacing: 1,
              direction: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              children: [
                null === l || void 0 === l
                  ? void 0
                  : l.map((e, l) => {
                      var o, i, n, t;
                      return (0, H.jsxs)(H.Fragment, {
                        children: [
                          (0, H.jsx)(H.Fragment, {
                            children:
                              'string' === typeof e.value &&
                              (0, H.jsx)(
                                je,
                                {
                                  label: `${null === e || void 0 === e ? void 0 : e.title}:`,
                                  children: (0, H.jsx)(N.A, {
                                    size: 'small',
                                    sx: { textTransform: 'capitalize' },
                                    label: null === e || void 0 === e ? void 0 : e.value,
                                    onDelete: () =>
                                      s(null === e || void 0 === e ? void 0 : e.title),
                                  }),
                                },
                                l
                              ),
                          }),
                          'Date' === e.title &&
                            (null === (o = e.value) || void 0 === o ? void 0 : o.from) &&
                            (null === (i = e.value) || void 0 === i ? void 0 : i.to) &&
                            (0, H.jsx)(
                              je,
                              {
                                label: `${e.title}:`,
                                children: (0, H.jsx)(N.A, {
                                  size: 'small',
                                  sx: { textTransform: 'capitalize' },
                                  label: (0, pe.fT)(
                                    null === (n = e.value) || void 0 === n ? void 0 : n.from,
                                    null === (t = e.value) || void 0 === t ? void 0 : t.to
                                  ),
                                  onDelete: () => s(null === e || void 0 === e ? void 0 : e.title),
                                }),
                              },
                              l
                            ),
                        ],
                      });
                    }),
                (0, H.jsx)(r.A, {
                  color: 'error',
                  onClick: () => i('Reset'),
                  startIcon: (0, H.jsx)(T.A, { icon: 'solar:trash-bin-trash-bold' }),
                  children: 'Clear',
                }),
              ],
            }),
          ],
        });
      }
      function je(e) {
        let { label: l, children: o, sx: i, ...n } = e;
        return (0, H.jsxs)(a.A, {
          component: S.A,
          variant: 'outlined',
          spacing: 1,
          direction: 'row',
          sx: { p: 1, borderRadius: 1, overflow: 'hidden', borderStyle: 'dashed', ...i },
          ...n,
          children: [
            (0, H.jsx)(w.A, { component: 'span', sx: { typography: 'subtitle2' }, children: l }),
            (0, H.jsx)(a.A, { spacing: 1, direction: 'row', flexWrap: 'wrap', children: o }),
          ],
        });
      }
      function Ae() {
        var e, l, o, U, V, q, N, Y, $, M, G, J, K, Q, Z, ee;
        const { enqueueSnackbar: le } = (0, R.dh)(),
          oe = (0, i.wA)(),
          ie = (0, F.f)(),
          ne = (0, j.u)(),
          te = (0, z.Mp)(),
          se = (0, h.rd)(),
          ae = (0, B.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          re = (0, m.C)(),
          [de, ce] = (0, n.useState)(''),
          {
            isDetailsReadAllowed: ue,
            isUpdateAllowed: xe,
            isDeleteAllowed: pe,
            isCreateAllowed: je,
          } = (0, k.J)('EXAM'),
          [Ae, ge] = (0, n.useState)(),
          [be, we] = (0, n.useState)('all'),
          [Ce, fe] = (0, n.useState)(''),
          [ye, Se] = (0, n.useState)(''),
          { loading: _e, examList: ke } = (0, i.d4)((e) => ({
            loading: e.exam.loading,
            examList: e.exam.exams,
          })),
          [De, Pe] = (0, n.useState)(!1),
          [Ee, Te] = (0, n.useState)({}),
          [Ie, Re] = (0, n.useState)(),
          [Fe, Le] = (0, n.useState)({ from: '', to: '' }),
          [ze, Oe] = (0, n.useState)([]),
          We = null === ke || void 0 === ke ? void 0 : ke.total,
          Be = [
            { id: '', label: 'No.' },
            { id: 'createDate', label: 'Date' },
            { id: 'title', label: 'Title' },
            { id: 'exam_type', label: 'Exam Type' },
            { id: 'is_active', label: 'Active' },
            { id: 'is_time_limited', label: 'Time Limited' },
            { id: 'duration', label: 'Duration' },
            { id: 'description', label: 'Description' },
            { id: '', label: '' },
          ],
          Ue = 'admin-exam',
          Ve = sessionStorage.getItem(`rowsPerPage_${Ue}`);
        (0, n.useEffect)(() => {
          const e = {
            page: ae.page + 1,
            search: Ie || '',
            limit: Ve || ae.rowsPerPage,
            sort: be,
            date: Fe,
            school: null === Ce || void 0 === Ce ? void 0 : Ce.value,
            course: null === ye || void 0 === ye ? void 0 : ye.value,
            exam_type: de,
            dispatch: oe,
          };
          oe((0, D.Qg)(e));
        }, [
          oe,
          Ie,
          ae.page,
          ae.rowsPerPage,
          null === Ce || void 0 === Ce ? void 0 : Ce.value,
          null === ye || void 0 === ye ? void 0 : ye.value,
          de,
          Ve,
          be,
          Fe,
        ]),
          (0, n.useEffect)(() => {
            Oe(null === ke || void 0 === ke ? void 0 : ke.exams);
          }, [ke]),
          (0, n.useEffect)(() => {
            sessionStorage.setItem('page-exam', ae.page + 1);
          }, [ae.page]);
        const qe = [],
          Ne =
            (null !== ze && void 0 !== ze && ze.length,
            !(null !== ze && void 0 !== ze && ze.length)),
          Ye = [
            {
              value: '',
              label: 'All',
              color: 'default',
              count:
                null !==
                  (e =
                    null === ke || void 0 === ke || null === (l = ke.count) || void 0 === l
                      ? void 0
                      : l.allCount) && void 0 !== e
                  ? e
                  : 0,
            },
            {
              value: 'school',
              label: 'School',
              color: 'success',
              count:
                null !==
                  (o =
                    null === ke || void 0 === ke || null === (U = ke.count) || void 0 === U
                      ? void 0
                      : U.schoolCount) && void 0 !== o
                  ? o
                  : 0,
            },
            {
              value: 'course',
              label: 'Course',
              color: 'warning',
              count:
                null !==
                  (V =
                    null === ke || void 0 === ke || null === (q = ke.count) || void 0 === q
                      ? void 0
                      : q.courseCount) && void 0 !== V
                  ? V
                  : 0,
            },
            {
              value: 'common',
              label: 'Common',
              color: 'secondary',
              count:
                null !==
                  (N =
                    null === ke || void 0 === ke || null === (Y = ke.count) || void 0 === Y
                      ? void 0
                      : Y.commonCount) && void 0 !== N
                  ? N
                  : 0,
            },
          ],
          $e = [
            {
              value: 'all',
              label: 'All',
              color: 'default',
              count:
                null !==
                  ($ =
                    null === ke || void 0 === ke || null === (M = ke.count) || void 0 === M
                      ? void 0
                      : M.allCount) && void 0 !== $
                  ? $
                  : 0,
            },
            {
              value: 'active',
              label: 'Active',
              color: 'success',
              count:
                null !==
                  (G =
                    null === ke || void 0 === ke || null === (J = ke.count) || void 0 === J
                      ? void 0
                      : J.activeCount) && void 0 !== G
                  ? G
                  : 0,
            },
            {
              value: 'inactive',
              label: 'Inactive',
              color: 'warning',
              count:
                null !==
                  (K =
                    null === ke || void 0 === ke || null === (Q = ke.count) || void 0 === Q
                      ? void 0
                      : Q.inactiveCount) && void 0 !== K
                  ? K
                  : 0,
            },
          ],
          Me = (0, n.useCallback)(
            (e) => {
              const l = null === ze || void 0 === ze ? void 0 : ze.filter((l) => l.id !== e);
              le('Delete success!'),
                Oe(l),
                ae.onUpdatePageDeleteRow(null === qe || void 0 === qe ? void 0 : qe.length);
            },
            [null === qe || void 0 === qe ? void 0 : qe.length, le, ae, ze]
          ),
          Ge = (0, n.useCallback)(
            (e) => {
              se.push(p.f.dashboard.invoice.edit(e));
            },
            [se]
          ),
          He = (0, n.useCallback)(
            (e) => {
              se.push(p.f.dashboard.invoice.details(e));
            },
            [se]
          ),
          Xe = (e) => {
            e && Te(e), Pe(!0);
          },
          Je = (e) => {
            switch (e) {
              case 'Status':
              default:
                break;
              case 'School':
                fe();
                break;
              case 'Course':
                Se();
                break;
              case 'Exam Type':
                ge();
                break;
              case 'Search':
                Re();
                break;
              case 'Reset':
                fe(), Se(), ge(), Re();
            }
          };
        return (0, H.jsxs)(H.Fragment, {
          children: [
            (0, H.jsx)(P.t, { title: 'Exam' }),
            De && (0, H.jsx)(ve, { isUpdate: Ee, setOpenExamId: Te, setOpen: Pe, open: De }),
            (0, H.jsxs)(c.A, {
              maxWidth: !te.themeStretch && 'xl',
              children: [
                (0, H.jsx)(O.A, {
                  heading: 'Exam',
                  links: [{ name: 'Dashboard', href: p.f.dashboard.root }, { name: 'Exam' }],
                  action: (0, H.jsx)(a.A, {
                    children:
                      je &&
                      (0, H.jsx)(r.A, {
                        onClick: () => Pe(!0),
                        variant: 'contained',
                        startIcon: (0, H.jsx)(T.A, { icon: 'mingcute:add-line' }),
                        children: 'New Exam',
                      }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, H.jsxs)(t.A, {
                  children: [
                    (0, H.jsxs)(a.A, {
                      display: 'flex',
                      flexDirection: 'row',
                      children: [
                        (0, H.jsx)(A.A, {
                          md: 6,
                          value: be,
                          onChange: (e, l) => {
                            we(l), ce('');
                          },
                          sx: {
                            px: 2.5,
                            mb: 1,
                            boxShadow: `inset 0 -2px 0 0 ${(0, g.X4)(ne.palette.grey[500], 0.08)}`,
                          },
                          children:
                            null === $e || void 0 === $e
                              ? void 0
                              : $e.map((e) =>
                                  (0, H.jsx)(
                                    b.A,
                                    {
                                      value: e.value,
                                      label: e.label,
                                      iconPosition: 'end',
                                      icon: (0, H.jsx)(E.A, { color: e.color, children: e.count }),
                                    },
                                    e.value
                                  )
                                ),
                        }),
                        (0, H.jsxs)(a.A, {
                          alignItems: 'center',
                          direction: 'row',
                          children: [
                            (0, H.jsxs)(r.A, {
                              disableRipple: !0,
                              color: 'inherit',
                              variant: 'outlined',
                              onClick: ie.onOpen,
                              endIcon: (0, H.jsx)(T.A, {
                                icon: ie.open
                                  ? 'eva:arrow-ios-upward-fill'
                                  : 'eva:arrow-ios-downward-fill',
                              }),
                              sx: { fontWeight: 'fontWeightSemiBold' },
                              children: [
                                'Sort By Exam Type :',
                                (0, H.jsx)(w.A, {
                                  component: 'span',
                                  sx: {
                                    ml: 1.5,
                                    fontWeight: 'fontWeightBold',
                                    textTransform: 'capitalize',
                                  },
                                  children: de || 'All',
                                }),
                              ],
                            }),
                            (0, H.jsx)(W.A, {
                              open: ie.open,
                              onClose: ie.onClose,
                              sx: { width: 140 },
                              children: Ye.map((e) =>
                                (0, H.jsx)(
                                  C.A,
                                  {
                                    selected: e.value === de,
                                    onClick: () => {
                                      ie.onClose(), ce(e.value);
                                    },
                                    children: e.label,
                                  },
                                  e.value
                                )
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, H.jsx)(he, {
                      type: de,
                      setType: ce,
                      setTypeLabel: ge,
                      dateFilter: { state: Fe, setState: Le },
                      onFilters: (e, l) => Re(l),
                      setSelectedSchool: fe,
                      setSelectedCourse: Se,
                      isSearchAvailable: !0,
                    }),
                    !(null !== ae && void 0 !== ae && ae.dense) &&
                      ((null === Ce || void 0 === Ce ? void 0 : Ce.label) ||
                        (null === ye || void 0 === ye ? void 0 : ye.label) ||
                        Ae ||
                        Ie) &&
                      (0, H.jsx)(me, {
                        filters: [
                          {
                            title: 'School',
                            value: null === Ce || void 0 === Ce ? void 0 : Ce.label,
                          },
                          { title: 'Exam Type', value: Ae },
                          {
                            title: 'Course',
                            value: null === ye || void 0 === ye ? void 0 : ye.label,
                          },
                          { title: 'Search', value: Ie },
                        ],
                        onFilters: Je,
                        onResetFilters: Je,
                        results: null === ze || void 0 === ze ? void 0 : ze.length,
                        sx: { p: 2.5, pt: 0 },
                      }),
                    (0, H.jsxs)(x.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: [
                        (0, H.jsx)(B.Uv, {
                          dense: ae.dense,
                          numSelected:
                            null === (Z = ae.selected) || void 0 === Z ? void 0 : Z.length,
                          rowCount: null === ze || void 0 === ze ? void 0 : ze.length,
                          onSelectAllRows: (e) => {
                            ae.onSelectAllRows(
                              e,
                              ze.map((e) => e.id)
                            );
                          },
                          action: (0, H.jsxs)(a.A, {
                            direction: 'row',
                            children: [
                              (0, H.jsx)(d.A, {
                                title: 'Sent',
                                children: (0, H.jsx)(v.A, {
                                  color: 'primary',
                                  children: (0, H.jsx)(T.A, { icon: 'iconamoon:send-fill' }),
                                }),
                              }),
                              (0, H.jsx)(d.A, {
                                title: 'Download',
                                children: (0, H.jsx)(v.A, {
                                  color: 'primary',
                                  children: (0, H.jsx)(T.A, { icon: 'eva:download-outline' }),
                                }),
                              }),
                              (0, H.jsx)(d.A, {
                                title: 'Print',
                                children: (0, H.jsx)(v.A, {
                                  color: 'primary',
                                  children: (0, H.jsx)(T.A, {
                                    icon: 'solar:printer-minimalistic-bold',
                                  }),
                                }),
                              }),
                              (0, H.jsx)(d.A, {
                                title: 'Delete',
                                children: (0, H.jsx)(v.A, {
                                  color: 'primary',
                                  onClick: re.onTrue,
                                  children: (0, H.jsx)(T.A, { icon: 'solar:trash-bin-trash-bold' }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, H.jsx)(I.A, {
                          children: (0, H.jsxs)(s.A, {
                            size: ae.dense ? 'small' : 'medium',
                            sx: { minWidth: 800 },
                            children: [
                              (0, H.jsx)(B.er, {
                                order: ae.order,
                                orderBy: ae.orderBy,
                                headLabel: Be,
                                rowCount: null === ze || void 0 === ze ? void 0 : ze.length,
                                numSelected:
                                  null === (ee = ae.selected) || void 0 === ee ? void 0 : ee.length,
                                onSort: ae.onSort,
                              }),
                              _e &&
                                (0, H.jsx)(u.A, {
                                  children: (0, H.jsx)(f.A, {
                                    children: (0, H.jsx)(y.A, {
                                      align: 'center',
                                      colSpan: 12,
                                      sx: { py: 3 },
                                      children: (0, H.jsx)(S.A, {
                                        sx: { textAlign: 'center' },
                                        children: (0, H.jsx)(_.A, { color: 'warning' }),
                                      }),
                                    }),
                                  }),
                                }),
                              (0, H.jsx)(u.A, {
                                children: (ze || []).map((e, l) => {
                                  var o;
                                  return (0, H.jsx)(
                                    X,
                                    {
                                      isDetailsReadAllowed: ue,
                                      isUpdateAllowed: xe,
                                      isDeleteAllowed: pe,
                                      index: l,
                                      page: ae.page + 1,
                                      rowsPerPage: Ve || ae.rowsPerPage || 5,
                                      handleEditClick: Xe,
                                      row: e,
                                      selected:
                                        null === ae ||
                                        void 0 === ae ||
                                        null === (o = ae.selected) ||
                                        void 0 === o
                                          ? void 0
                                          : o.includes(e.id),
                                      onSelectRow: () => ae.onSelectRow(e.id),
                                      onViewRow: () => He(e.id),
                                      onEditRow: () => Ge(e.id),
                                      onDeleteRow: () => Me(e.id),
                                      loading: _e,
                                      colSpan: null === Be || void 0 === Be ? void 0 : Be.length,
                                    },
                                    e.id
                                  );
                                }),
                              }),
                              (0, H.jsx)(B.Sm, { notFound: Ne }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, H.jsx)(B.We, {
                      count: We || 0,
                      page: ae.page,
                      rowsPerPage: ae.rowsPerPage,
                      onPageChange: ae.onChangePage,
                      onRowsPerPageChange: ae.onChangeRowsPerPage,
                      dense: ae.dense,
                      onChangeDense: ae.onChangeDense,
                      identifier: Ue,
                    }),
                  ],
                }),
              ],
            }),
            (0, H.jsx)(L.T, {
              open: re.value,
              onClose: re.onFalse,
              title: 'Delete',
              content: (0, H.jsxs)(H.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, H.jsxs)('strong', { children: [' ', ae.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, H.jsx)(r.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  re.onFalse();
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
//# sourceMappingURL=131.26985f4b.chunk.js.map
