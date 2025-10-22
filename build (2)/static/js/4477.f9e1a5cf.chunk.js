'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [4477],
  {
    4477: (e, l, t) => {
      t.r(l), t.d(l, { default: () => me });
      var n = t(53536),
        o = t(62378),
        s = t(84575),
        i = t(79456),
        a = t(65043),
        d = t(12110),
        r = t(71806),
        c = t(74600),
        u = t(49633),
        h = t(77739),
        v = t(19252),
        p = t(73460),
        x = t(71716),
        m = t(79650),
        g = t(36631),
        j = t(29013),
        A = t(90310),
        b = t(40360),
        S = t(68738),
        C = t(39652),
        y = t(8555),
        f = t(97334),
        w = t(67132),
        D = t(22590),
        P = t(59229),
        R = t(69805),
        E = t(30743),
        k = t(75618),
        O = t(36026),
        _ = t(77804),
        U = t(69600),
        F = t(94857),
        I = t(70074),
        L = t(29070),
        T = t(83858),
        N = t(7805),
        q = t(73216),
        z = t(94814),
        V = t(94496),
        Y = t(26353),
        B = t(39336),
        W = t(13877),
        $ = t(73705),
        M = t(40846),
        G = t(70579);
      function H(e) {
        var l, t, n, o;
        let {
          row: s,
          selected: a,
          onSelectRow: d,
          onViewRow: r,
          onEditRow: c,
          onDeleteRow: v,
          loading: p,
          colSpan: m,
          handleEditClick: g,
          index: j,
          page: A,
          rowsPerPage: b,
          tab: y,
          isDetailsReadAllowed: f,
          isDeleteAllowed: w,
        } = e;
        const {
          name: R,
          phone: E,
          email: k,
          _id: U,
          createdAt: F,
          country_code: L,
          school: T,
          student: N,
        } = s;
        console.log('school', T);
        const H = (0, i.wA)(),
          K = (0, P.C)(),
          J = (0, M.f)(),
          { role: X } = (0, W.B)(),
          Z = (0, q.Zp)(),
          Q = L ? `+${L} ${E}` : E;
        return (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsxs)(S.A, {
              hover: !0,
              selected: a,
              children: [
                (0, G.jsx)(C.A, {
                  children: (0, G.jsx)(V.A, {
                    sx: { textTransform: 'capitalize', marginLeft: '5px' },
                    variant: 'caption',
                    children: (A - 1) * b + j + 1,
                  }),
                }),
                (0, G.jsx)(C.A, {
                  children: (0, G.jsx)(Y.A, {
                    primary: (0, $.ts)(
                      'COURSE' === y ? (null === s || void 0 === s ? void 0 : s.start_date) : F
                    ),
                    secondary: (0, $.qi)(
                      'COURSE' === y ? (null === s || void 0 === s ? void 0 : s.start_date) : F
                    ),
                    primaryTypographyProps: { typography: 'body2', noWrap: !0 },
                    secondaryTypographyProps: { mt: 0.5, component: 'span', typography: 'caption' },
                  }),
                }),
                'COURSE' === y
                  ? (0, G.jsxs)(G.Fragment, {
                      children: [
                        (0, G.jsx)(C.A, {
                          align: 'left',
                          children: (0, G.jsx)(Y.A, {
                            primary:
                              (null === s ||
                              void 0 === s ||
                              null === (l = s.student) ||
                              void 0 === l
                                ? void 0
                                : l.phone) ||
                              (null === s ||
                              void 0 === s ||
                              null === (t = s.student) ||
                              void 0 === t
                                ? void 0
                                : t.name) ||
                              '---',
                            secondary:
                              null === s || void 0 === s || null === (n = s.student) || void 0 === n
                                ? void 0
                                : n.email,
                            primaryTypographyProps: { typography: 'body2', noWrap: !0 },
                            secondaryTypographyProps: {
                              mt: 0.5,
                              component: 'span',
                              typography: 'caption',
                            },
                          }),
                        }),
                        (0, G.jsx)(C.A, {
                          align: 'left',
                          children: (0, G.jsx)(V.A, {
                            variant: 'body2',
                            children: (null === T || void 0 === T ? void 0 : T.name) || '---',
                          }),
                        }),
                        (0, G.jsx)(C.A, {
                          align: 'left',
                          children: (0, G.jsx)(V.A, {
                            variant: 'body2',
                            children:
                              (null === s || void 0 === s || null === (o = s.course) || void 0 === o
                                ? void 0
                                : o.title) || '---',
                          }),
                        }),
                      ],
                    })
                  : (0, G.jsxs)(G.Fragment, {
                      children: [
                        (0, G.jsx)(C.A, { children: R || '---' }),
                        (0, G.jsx)(C.A, {
                          children: (null === T || void 0 === T ? void 0 : T.name) || '---',
                        }),
                        (0, G.jsx)(C.A, {
                          align: 'left',
                          children: (0, G.jsx)(V.A, { variant: 'body2', children: Q || '---' }),
                        }),
                        (0, G.jsx)(C.A, {
                          align: 'left',
                          children: (0, G.jsx)(V.A, { variant: 'body2', children: k || '---' }),
                        }),
                      ],
                    }),
                ('super_admin' === X || 'member' === X) &&
                  (0, G.jsx)(C.A, {
                    align: 'right',
                    sx: { px: 1 },
                    children: (0, G.jsx)(x.A, {
                      color: J.open ? 'inherit' : 'default',
                      onClick: J.onOpen,
                      children: (0, G.jsx)(_.A, { icon: 'eva:more-vertical-fill' }),
                    }),
                  }),
              ],
            }),
            (0, G.jsxs)(M.A, {
              open: J.open,
              onClose: J.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: [
                (0, G.jsx)(h.A, {
                  title: f ? 'View Details' : "You don't have permission",
                  children: (0, G.jsx)('span', {
                    children: (0, G.jsxs)(z.A, {
                      disabled: !f,
                      onClick: () => {
                        return (
                          (e = (null === N || void 0 === N ? void 0 : N._id) || U),
                          void Z(D.f.dashboard.student_view(e), { state: e })
                        );
                        var e;
                      },
                      children: [(0, G.jsx)(_.A, { icon: 'solar:eye-bold' }), 'View'],
                    }),
                  }),
                }),
                (0, G.jsx)(B.A, { sx: { borderStyle: 'dashed' } }),
                (0, G.jsx)(h.A, {
                  title: w ? 'Delete' : "You don't have permission",
                  children: (0, G.jsx)('span', {
                    children: (0, G.jsxs)(z.A, {
                      disabled: !w,
                      onClick: () => {
                        K.onTrue(), J.onClose();
                      },
                      sx: { color: 'error.main' },
                      children: [(0, G.jsx)(_.A, { icon: 'solar:trash-bin-trash-bold' }), 'Delete'],
                    }),
                  }),
                }),
              ],
            }),
            (0, G.jsx)(I.T, {
              open: K.value,
              onClose: K.onFalse,
              title: 'Delete',
              content: `Are you sure want to delete '${R}' ?`,
              action: (0, G.jsx)(u.A, {
                variant: 'contained',
                color: 'error',
                onClick: () =>
                  ((e) => {
                    const l = { StudentId: e, dispatch: H };
                    H((0, O.LP)(l)), K.onFalse();
                  })(U),
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      var K = t(80899),
        J = t(24858),
        X = t(18403),
        Z = t(38246),
        Q = t(26240),
        ee = t(30344),
        le = t(83462),
        te = t(4219),
        ne = t(35316),
        oe = t(77105);
      function se(e) {
        let {
          open: l,
          setOpen: t,
          isUpdate: n,
          setOpenStudentId: o,
          setOpenStudentSuccessDialog: s,
        } = e;
        const d = (0, Q.A)(),
          r = (0, ee.A)(d.breakpoints.down('md')),
          u = () => {
            t(!1), o({});
          },
          h = (0, i.wA)(),
          { loading: v } = (0, i.d4)((e) => ({})),
          p = K.Ik().shape({
            name: K.Yj().required('Name is required'),
            phone: K.Yj(),
            email: K.Yj().email().required('Email is required'),
          }),
          x = (0, a.useMemo)(
            () =>
              null !== n && void 0 !== n && n._id
                ? {
                    name: (null === n || void 0 === n ? void 0 : n.name) || '',
                    phone: (null === n || void 0 === n ? void 0 : n.phone) || '',
                    email: (null === n || void 0 === n ? void 0 : n.email) || '',
                  }
                : { name: '', phone: '', email: '' },
            [
              null === n || void 0 === n ? void 0 : n._id,
              null === n || void 0 === n ? void 0 : n.name,
              null === n || void 0 === n ? void 0 : n.phone,
              null === n || void 0 === n ? void 0 : n.email,
            ]
          );
        console.log(n);
        const m = (0, J.mN)({ resolver: (0, X.t)(p), defaultValues: x }),
          {
            reset: g,
            handleSubmit: j,
            formState: { isSubmitting: A, errors: b },
          } = m;
        console.log(b);
        const S = () => {
            g(x);
          },
          C = j(async (e) => {
            const l = { ...e },
              t = {
                state: l,
                setOpenStudentSuccessDialog: s,
                dispatch: h,
                handleClose: u,
                handleClear: S,
              },
              o = {
                state: l,
                StudentId: null === n || void 0 === n ? void 0 : n._id,
                dispatch: h,
                handleClose: u,
                handleClear: S,
              };
            null !== n && void 0 !== n && n._id ? h((0, O.n8)(o)) : h((0, O.s5)(t)), u(), S();
          }),
          y = (0, G.jsxs)(c.A, {
            spacing: 3,
            sx: { p: 1, px: 0 },
            children: [
              (0, G.jsx)(c.A, {
                spacing: 1.5,
                children: (0, G.jsx)(oe.o3, {
                  name: 'name',
                  required: !0,
                  label: 'Name',
                  type: 'text',
                  placeholder: 'Name',
                }),
              }),
              (0, G.jsx)(c.A, {
                spacing: 1.5,
                children: (0, G.jsx)(oe.o3, {
                  required: !0,
                  name: 'phone',
                  type: 'number',
                  placeholder: 'Phone',
                  label: 'Phone',
                  onInput: (e) => {
                    const l = e.target.value.replace(/\D/g, '').slice(0, 10);
                    e.target.value = l;
                  },
                }),
              }),
              (0, G.jsx)(c.A, {
                spacing: 1.5,
                children: (0, G.jsx)(oe.o3, {
                  required: !0,
                  name: 'email',
                  type: 'email',
                  placeholder: 'Email',
                  label: 'Email',
                }),
              }),
              (0, G.jsx)(c.A, {
                sx: { marginBottom: '1rem' },
                children: (0, G.jsx)(Z.A, {
                  type: 'submit',
                  variant: 'contained',
                  size: 'small',
                  loading: A || v,
                  sx: { px: 1, mx: 12, py: 3, color: 'white' },
                  color: 'success',
                  children: 'Submit Form',
                }),
              }),
            ],
          });
        return (0, G.jsx)('div', {
          children: (0, G.jsxs)(le.A, {
            fullScreen: r,
            open: l,
            onClose: u,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, G.jsx)(te.A, {
                id: 'responsive-dialog-title',
                children: null !== n && void 0 !== n && n._id ? 'Update Student' : 'Create Student',
              }),
              (0, G.jsx)(ne.A, {
                sx: { minWidth: '450px' },
                children: (0, G.jsx)(oe.Ay, { methods: m, onSubmit: C, children: y }),
              }),
            ],
          }),
        });
      }
      var ie = t(45376),
        ae = t(67784),
        de = t(51787),
        re = t(1427);
      function ce(e) {
        let {
          onFilters: l,
          isSearchAvailable: t,
          setSelectedCourse: n,
          setSelectedStudent: o,
          dateFilter: s,
          tab: d,
        } = e;
        const [r, u] = (0, a.useState)(''),
          [h, v] = (0, a.useState)(''),
          p = (0, i.wA)(),
          { state: x, setState: m } = s,
          { courseList: g, studentsList: j } = (0, i.d4)((e) => ({
            courseList: e.Course.course,
            studentsList: e.student.students,
          }));
        console.log('courseList =>', g);
        const A = (0, a.useCallback)(
            (e) => {
              l('name', e.target.value);
            },
            [l]
          ),
          b = [
            { label: 'All', value: '' },
            ...((null === g || void 0 === g ? void 0 : g.courses) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          S = (e) => {
            u(e.target.value);
          };
        (0, a.useEffect)(() => {
          const e = { page: 1, search: r, limit: 10, dispatch: p };
          'COURSE' === d && p((0, re.OM)(e));
        }, [p, r, d]);
        const C = [
            { label: 'All', value: '' },
            ...((null === j || void 0 === j ? void 0 : j.students) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          y = (e) => {
            v(e.target.value);
          };
        return (
          (0, a.useEffect)(() => {
            const e = { page: 1, search: h, limit: 10, dispatch: p };
            'COURSE' === d && p((0, O.Y)(e));
          }, [p, h, d]),
          (0, G.jsx)(G.Fragment, {
            children: (0, G.jsxs)(c.A, {
              spacing: 2,
              alignItems: { xs: 'flex-end', md: 'center' },
              justifyContent: 'COURSE' === d ? 'space-between' : 'flex-end',
              direction: { xs: 'column', md: 'row' },
              sx: { p: 2.5, pr: { xs: 2.5, md: 1 } },
              children: [
                t &&
                  'COURSE' !== d &&
                  (0, G.jsx)(c.A, {
                    direction: 'row',
                    alignItems: 'center',
                    spacing: 2,
                    sx: { width: 300 },
                    children: (0, G.jsx)(ae.A, {
                      fullWidth: !0,
                      onChange: A,
                      placeholder: 'Search Students',
                      size: 'small',
                      InputProps: {
                        startAdornment: (0, G.jsx)(de.A, {
                          position: 'start',
                          children: (0, G.jsx)(_.A, {
                            icon: 'eva:search-fill',
                            sx: { color: 'text.disabled' },
                          }),
                        }),
                      },
                    }),
                  }),
                (0, G.jsxs)(c.A, {
                  direction: 'row',
                  spacing: 2,
                  sx: { flexGrow: 'COURSE' === d ? 0 : 1 },
                  children: [
                    (0, G.jsx)(ae.A, {
                      name: 'date',
                      label: 'From Date',
                      size: 'small',
                      type: 'date',
                      variant: 'filled',
                      InputLabelProps: { shrink: !0 },
                      onChange: (e) => m({ ...x, from: e.target.value }),
                      sx: { width: 180 },
                    }),
                    (0, G.jsx)(ae.A, {
                      name: 'date',
                      label: 'To Date',
                      size: 'small',
                      type: 'date',
                      variant: 'filled',
                      InputLabelProps: { shrink: !0 },
                      onChange: (e) => m({ ...x, to: e.target.value }),
                      sx: { width: 180 },
                    }),
                  ],
                }),
                'COURSE' === d &&
                  (0, G.jsxs)(c.A, {
                    direction: 'row',
                    spacing: 2,
                    children: [
                      (0, G.jsx)(ie.A, {
                        sx: { width: 250 },
                        options: b,
                        autoHighlight: !0,
                        size: 'small',
                        getOptionLabel: (e) => e.label,
                        onChange: (e, l) => {
                          n(l || '');
                        },
                        renderInput: (e) =>
                          (0, G.jsx)(ae.A, { ...e, label: 'All Course', onChange: S }),
                      }),
                      (0, G.jsx)(ie.A, {
                        sx: { width: 250 },
                        options: C,
                        autoHighlight: !0,
                        size: 'small',
                        getOptionLabel: (e) => e.label,
                        onChange: (e, l) => {
                          o(l || '');
                        },
                        renderInput: (e) =>
                          (0, G.jsx)(ae.A, { ...e, label: 'All Students', onChange: y }),
                      }),
                    ],
                  }),
              ],
            }),
          })
        );
      }
      var ue = t(16628),
        he = t(24836),
        ve = t(50147);
      const pe = (0, a.forwardRef)((e, l) => (0, G.jsx)(he.A, { direction: 'up', ref: l, ...e }));
      function xe(e) {
        var l;
        let { open: t, onClose: n } = e;
        const { studentDetails: o } = (0, i.d4)((e) => ({
          studentDetails: e.student.studentDetails,
        }));
        return (0, G.jsx)('div', {
          children: (0, G.jsxs)(le.A, {
            keepMounted: !0,
            open: t,
            TransitionComponent: pe,
            onClose: n,
            children: [
              (0, G.jsx)(te.A, {
                color: 'green',
                sx: { mb: 0, pb: 0 },
                children: 'Your registration has been successfully completed',
              }),
              (0, G.jsxs)(te.A, {
                color: 'GrayText',
                variant: 'body2',
                children: [
                  (0, G.jsx)(V.A, {
                    variant: 'subtitle2',
                    sx: { color: ve.A[700] },
                    children:
                      null === o || void 0 === o || null === (l = o.setPasswordData) || void 0 === l
                        ? void 0
                        : l.message,
                  }),
                  'By using this link, you can create a password. Once you have both the email and password, you will be able to login to your dashboard.',
                ],
              }),
            ],
          }),
        });
      }
      function me() {
        var e, l, t;
        const { enqueueSnackbar: q } = (0, F.dh)(),
          z = (0, i.wA)(),
          V = (0, s.u)(),
          Y = (0, L.Mp)(),
          B = (0, w.rd)(),
          W = (0, N.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          $ = (0, P.C)(),
          { isDetailsReadAllowed: M, isDeleteAllowed: K } = (0, R.J)('STUDENT'),
          [J, X] = (0, a.useState)('all'),
          [Z, Q] = (0, a.useState)(''),
          [ee, le] = (0, a.useState)(''),
          {
            loading: te,
            studentsList: ne,
            ExcelData: oe,
            studentsCourses: ie,
          } = (0, i.d4)((e) => ({
            loading: e.student.loading,
            studentsList: e.student.students,
            studentsCourses: e.student.adminStudentCourse,
            ExcelData: e.excel.ExcelData,
          })),
          [ae, de] = (0, a.useState)(!1),
          [re, he] = (0, a.useState)(!1),
          [ve, pe] = (0, a.useState)({}),
          [me, ge] = (0, a.useState)(),
          [je, Ae] = (0, a.useState)({ from: '', to: '' }),
          be = 'admin-student-list',
          Se = sessionStorage.getItem(`rowsPerPage_${be}`),
          [Ce, ye] = (0, a.useState)([]),
          fe =
            'COURSE' === J
              ? null === ie || void 0 === ie
                ? void 0
                : ie.total
              : null === ne || void 0 === ne
                ? void 0
                : ne.total,
          we = [
            { id: '', label: 'No.' },
            { id: 'createDate', label: 'Registered Date' },
            { id: 'name', label: 'Name' },
            { id: 'school', label: 'School' },
            { id: 'phone', label: 'Phone' },
            { id: 'email', label: 'Email' },
            { id: '' },
          ],
          De = [
            { id: '', label: 'No.' },
            { id: 'createDate', label: 'Start Date' },
            { id: 'contact', label: 'Contact' },
            { id: 'school', label: 'School' },
            { id: 'course_name', label: 'Course Name' },
            { id: '' },
          ],
          Pe = () => ('COURSE' === J ? De : we);
        (0, a.useEffect)(() => {
          const e = {
            page: W.page + 1,
            search: me || '',
            date: je,
            limit: Se || W.rowsPerPage,
            school: null === Z || void 0 === Z ? void 0 : Z.value,
            student_type: '',
            dispatch: z,
          };
          z((0, O.Y)(e));
        }, [z, me, W.page, Se, W.rowsPerPage, null === Z || void 0 === Z ? void 0 : Z.value, je]),
          (0, a.useEffect)(() => {
            if ('COURSE' === J) {
              const e = {
                  course: null === Z || void 0 === Z ? void 0 : Z.value,
                  student: null === ee || void 0 === ee ? void 0 : ee.value,
                },
                l = {
                  page: W.page + 1,
                  search: me || '',
                  date: je,
                  limit: Se || W.rowsPerPage,
                  state: { filterData: e },
                  dispatch: z,
                };
              z((0, O.Kr)(l));
            }
          }, [
            z,
            me,
            W.page,
            Se,
            W.rowsPerPage,
            null === Z || void 0 === Z ? void 0 : Z.value,
            je,
            J,
            null === ee || void 0 === ee ? void 0 : ee.value,
          ]),
          console.log(
            'studentsCourses?.studentCourses',
            null === ie || void 0 === ie ? void 0 : ie.studentCourses
          ),
          console.log('dirct', null === ne || void 0 === ne ? void 0 : ne.students),
          (0, a.useEffect)(() => {
            ye(
              'COURSE' === J
                ? null === ie || void 0 === ie
                  ? void 0
                  : ie.studentCourses
                : null === ne || void 0 === ne
                  ? void 0
                  : ne.students
            );
          }, [null === ie || void 0 === ie ? void 0 : ie.studentCourses, ne, J]);
        const Re = [],
          Ee =
            (null !== Ce && void 0 !== Ce && Ce.length,
            !(null !== Ce && void 0 !== Ce && Ce.length)),
          ke = (0, a.useCallback)(
            (e) => {
              const l = null === Ce || void 0 === Ce ? void 0 : Ce.filter((l) => l.id !== e);
              q('Delete success!'),
                ye(l),
                W.onUpdatePageDeleteRow(null === Re || void 0 === Re ? void 0 : Re.length);
            },
            [null === Re || void 0 === Re ? void 0 : Re.length, q, W, Ce]
          ),
          Oe = (0, a.useCallback)(
            (e) => {
              B.push(D.f.dashboard.invoice.edit(e));
            },
            [B]
          ),
          _e = (0, a.useCallback)(
            (e) => {
              B.push(D.f.dashboard.invoice.details(e));
            },
            [B]
          ),
          Ue = (e) => {
            e && pe(e), de(!0);
          },
          Fe = (e) => {
            switch (e) {
              case 'Status':
              default:
                break;
              case 'Country':
              case 'Reset':
                Q();
            }
          };
        (0, a.useEffect)(() => {
          const e = {
            module_type: 'student',
            sort: '',
            date: '',
            search: me || '',
            partner: '',
            partner_type: '',
            lab_model: '',
            status: '',
            type: '',
            country: '',
            school: null === Z || void 0 === Z ? void 0 : Z.value,
            classID: '',
            dispatch: z,
          };
          z((0, k.pV)(e));
        }, [z, me, null === Z || void 0 === Z ? void 0 : Z.value]),
          (0, a.useEffect)(() => {
            if ('COURSE' === J) {
              const e = {
                module_type: 'student_course',
                sort: '',
                date: '',
                search: me || '',
                partner: '',
                partner_type: '',
                lab_model: '',
                status: '',
                type: '',
                country: '',
                school: null === Z || void 0 === Z ? void 0 : Z.value,
                classID: '',
                dispatch: z,
              };
              z((0, k.pV)(e));
            }
          }, [z, me, null === Z || void 0 === Z ? void 0 : Z.value, J]);
        const Ie = (0, n.map)(
            (null === oe || void 0 === oe ? void 0 : oe.students) ||
              (null === oe || void 0 === oe ? void 0 : oe.studentCourses),
            (e, l) => ({
              ...e,
              sl: l,
              name: null === e || void 0 === e ? void 0 : e.name,
              phone: null === e || void 0 === e ? void 0 : e.phone,
              email: null === e || void 0 === e ? void 0 : e.email,
              shuffle_code: null === e || void 0 === e ? void 0 : e.shuffle_code,
            })
          ),
          Le = [
            {
              label: 'All',
              value: 'all',
              count: null === ne || void 0 === ne ? void 0 : ne.total,
              color: 'success',
            },
            {
              label: 'Course',
              value: 'COURSE',
              count: null === ie || void 0 === ie ? void 0 : ie.total,
              color: 'warning',
            },
          ];
        return (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsx)(E.t, { title: 'Student' }),
            ae &&
              (0, G.jsx)(se, {
                isUpdate: ve,
                setOpenStudentId: pe,
                setOpen: de,
                open: ae,
                setOpenStudentSuccessDialog: he,
              }),
            re && (0, G.jsx)(xe, { onClose: () => he(!1), setOpen: he, open: re }),
            (0, G.jsxs)(v.A, {
              maxWidth: !Y.themeStretch && 'xl',
              children: [
                (0, G.jsx)(T.A, {
                  heading: 'Students',
                  links: [{ name: 'Dashboard', href: D.f.dashboard.root }, { name: 'Students' }],
                  action: (0, G.jsx)(c.A, {
                    direction: 'row',
                    alignItems: 'start',
                    justifyContent: 'flex-end',
                    display: 'flex',
                    children:
                      oe &&
                      (null === oe || void 0 === oe ? void 0 : oe.students) &&
                      (null === oe || void 0 === oe || null === (e = oe.students) || void 0 === e
                        ? void 0
                        : e.length) > 0 &&
                      (0, G.jsx)(u.A, {
                        sx: {
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                        },
                        children: (0, G.jsxs)(o.CSVLink, {
                          data: Ie,
                          headers: [
                            { label: 'sl', key: 'sl' },
                            { label: 'Name', key: 'name' },
                            { label: 'Phone', key: 'phone' },
                            { label: 'Email', key: 'email' },
                            { label: 'Shuffle Code', key: 'shuffle_code' },
                          ],
                          filename: 'Student-List.csv',
                          style: {
                            textDecoration: 'none',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                          },
                          children: [
                            (0, G.jsx)(g.A, { sx: { marginRight: '5px' } }),
                            ' Download (',
                            null === oe || void 0 === oe ? void 0 : oe.students.length,
                            ')',
                          ],
                        }),
                      }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, G.jsxs)(d.A, {
                  children: [
                    (0, G.jsx)(j.A, {
                      value: J,
                      onChange: (e, l) => X(l),
                      sx: {
                        px: 2.5,
                        boxShadow: `inset 0 -2px 0 0 ${(0, A.X4)(V.palette.grey[500], 0.08)}`,
                      },
                      children:
                        null === Le || void 0 === Le
                          ? void 0
                          : Le.map((e) =>
                              (0, G.jsx)(
                                b.A,
                                { value: e.value, label: e.label, iconPosition: 'end' },
                                e.value
                              )
                            ),
                    }),
                    (0, G.jsx)(ce, {
                      onFilters: (e, l) => ge(l),
                      isSearchAvailable: !0,
                      setSelectedCourse: Q,
                      dateFilter: { state: je, setState: Ae },
                      tab: J,
                      setSelectedStudent: le,
                    }),
                    !(null !== W && void 0 !== W && W.dense) &&
                      (null === Z || void 0 === Z ? void 0 : Z.label) &&
                      (0, G.jsx)(ue.A, {
                        filters: [
                          { title: 'Course', value: null === Z || void 0 === Z ? void 0 : Z.label },
                          {
                            title: 'Student',
                            value: null === ee || void 0 === ee ? void 0 : ee.label,
                          },
                        ],
                        onFilters: Fe,
                        onResetFilters: Fe,
                        results: null === Ce || void 0 === Ce ? void 0 : Ce.length,
                        sx: { p: 2.5, pt: 0 },
                      }),
                    (0, G.jsxs)(m.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: [
                        (0, G.jsx)(N.Uv, {
                          dense: W.dense,
                          numSelected:
                            null === (l = W.selected) || void 0 === l ? void 0 : l.length,
                          rowCount: null === Ce || void 0 === Ce ? void 0 : Ce.length,
                          onSelectAllRows: (e) => {
                            W.onSelectAllRows(
                              e,
                              Ce.map((e) => e.id)
                            );
                          },
                          action: (0, G.jsxs)(c.A, {
                            direction: 'row',
                            children: [
                              (0, G.jsx)(h.A, {
                                title: 'Sent',
                                children: (0, G.jsx)(x.A, {
                                  color: 'primary',
                                  children: (0, G.jsx)(_.A, { icon: 'iconamoon:send-fill' }),
                                }),
                              }),
                              (0, G.jsx)(h.A, {
                                title: 'Download',
                                children: (0, G.jsx)(x.A, {
                                  color: 'primary',
                                  children: (0, G.jsx)(_.A, { icon: 'eva:download-outline' }),
                                }),
                              }),
                              (0, G.jsx)(h.A, {
                                title: 'Print',
                                children: (0, G.jsx)(x.A, {
                                  color: 'primary',
                                  children: (0, G.jsx)(_.A, {
                                    icon: 'solar:printer-minimalistic-bold',
                                  }),
                                }),
                              }),
                              (0, G.jsx)(h.A, {
                                title: 'Delete',
                                children: (0, G.jsx)(x.A, {
                                  color: 'primary',
                                  onClick: $.onTrue,
                                  children: (0, G.jsx)(_.A, { icon: 'solar:trash-bin-trash-bold' }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, G.jsx)(U.A, {
                          children: (0, G.jsxs)(r.A, {
                            size: W.dense ? 'small' : 'medium',
                            sx: { minWidth: 800 },
                            children: [
                              (0, G.jsx)(N.er, {
                                order: W.order,
                                orderBy: W.orderBy,
                                headLabel: Pe(),
                                rowCount: null === Ce || void 0 === Ce ? void 0 : Ce.length,
                                numSelected:
                                  null === (t = W.selected) || void 0 === t ? void 0 : t.length,
                                onSort: W.onSort,
                              }),
                              te
                                ? (0, G.jsx)(p.A, {
                                    children: (0, G.jsx)(S.A, {
                                      children: (0, G.jsx)(C.A, {
                                        align: 'center',
                                        colSpan: 12,
                                        sx: { py: 3 },
                                        children: (0, G.jsx)(y.A, {
                                          sx: { textAlign: 'center' },
                                          children: (0, G.jsx)(f.A, { color: 'warning' }),
                                        }),
                                      }),
                                    }),
                                  })
                                : (0, G.jsx)(p.A, {
                                    children: (Ce || []).map((e, l) => {
                                      var t, n;
                                      return (0, G.jsx)(
                                        H,
                                        {
                                          isDetailsReadAllowed: M,
                                          isDeleteAllowed: K,
                                          index: l,
                                          page: W.page + 1,
                                          rowsPerPage: Se || W.rowsPerPage || 5,
                                          handleEditClick: Ue,
                                          row: e,
                                          selected:
                                            null === W ||
                                            void 0 === W ||
                                            null === (t = W.selected) ||
                                            void 0 === t
                                              ? void 0
                                              : t.includes(e.id),
                                          onSelectRow: () => W.onSelectRow(e.id),
                                          onViewRow: () => _e(e.id),
                                          onEditRow: () => Oe(e.id),
                                          onDeleteRow: () => ke(e.id),
                                          loading: te,
                                          colSpan:
                                            null === (n = Pe()) || void 0 === n ? void 0 : n.length,
                                          tab: J,
                                        },
                                        e.id
                                      );
                                    }),
                                  }),
                              (0, G.jsx)(N.Sm, { notFound: Ee }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, G.jsx)(N.We, {
                      count: fe || 0,
                      page: W.page,
                      rowsPerPage: W.rowsPerPage,
                      onPageChange: W.onChangePage,
                      onRowsPerPageChange: W.onChangeRowsPerPage,
                      dense: W.dense,
                      onChangeDense: W.onChangeDense,
                      identifier: be,
                    }),
                  ],
                }),
              ],
            }),
            (0, G.jsx)(I.T, {
              open: $.value,
              onClose: $.onFalse,
              title: 'Delete',
              content: (0, G.jsxs)(G.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, G.jsxs)('strong', { children: [' ', W.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, G.jsx)(u.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  $.onFalse();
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
//# sourceMappingURL=4477.f9e1a5cf.chunk.js.map
