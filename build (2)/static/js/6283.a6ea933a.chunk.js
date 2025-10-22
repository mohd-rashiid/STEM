'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [6283],
  {
    86283: (e, l, i) => {
      i.r(l), i.d(l, { default: () => fe });
      var t = i(86178),
        n = i.n(t),
        o = i(53536),
        d = i(62378),
        a = i(33155),
        s = i(79456),
        r = i(65043),
        u = i(12110),
        c = i(71806),
        v = i(74600),
        x = i(49633),
        h = i(77739),
        p = i(19252),
        m = i(73460),
        g = i(71716),
        j = i(79650),
        b = i(62954),
        A = i(36631),
        f = i(67132),
        C = i(22590),
        w = i(59229),
        S = i(69805),
        y = i(30743),
        _ = i(75618),
        k = i(70855),
        P = i(77804),
        D = i(69600),
        E = i(94857),
        I = i(70074),
        R = i(29070),
        F = i(83858),
        O = i(7805),
        L = i(80899),
        T = i(24858),
        z = i(18403),
        Y = i(38246),
        N = i(26240),
        q = i(30344),
        U = i(94814),
        M = i(45376),
        V = i(96446),
        W = i(67784),
        B = i(83462),
        H = i(4219),
        $ = i(35316),
        G = i(11177),
        Q = i(1427),
        J = i(36026),
        K = i(77105),
        X = i(70579);
      function Z(e) {
        var l, i, t, n, o, d, a;
        let {
          open: u,
          setOpen: c,
          isUpdate: h,
          setCertificateData: p,
          setOpenStudentSuccessDialog: m,
        } = e;
        const g = (0, N.A)(),
          j = (0, q.A)(g.breakpoints.down('md')),
          b = () => {
            c(!1), p({});
          },
          A = (0, s.wA)(),
          {
            loading: f,
            studentsList: C,
            examList: w,
            courseList: S,
          } = (0, s.d4)((e) => ({
            loading: e.lmsExamCertificate.loading,
            studentsList: e.student.students,
            examList: e.exam.exams,
            courseList: e.Course.course,
          })),
          [y, _] = (0, r.useState)({ label: '', value: '' }),
          [P, D] = (0, r.useState)(''),
          [E, I] = (0, r.useState)({ label: '', value: '' }),
          [R, F] = (0, r.useState)(''),
          [O, Z] = (0, r.useState)({ label: '', value: '' }),
          [ee, le] = (0, r.useState)(''),
          [ie, te] = (0, r.useState)(''),
          [ne, oe] = (0, r.useState)(''),
          de = L.Ik().shape({
            title: L.Yj(),
            type: L.Yj(),
            course: L.Ik().shape({ label: L.Yj(), value: L.Yj() }),
            exam: L.Ik().shape({ label: L.Yj(), value: L.Yj() }),
            student: L.Ik().shape({ label: L.Yj(), value: L.Yj() }),
            name: L.Yj(),
            phone: L.Yj(),
            email: L.Yj().email(),
            is_email_required: L.zM(),
          }),
          ae = (0, r.useMemo)(() => {
            var e, l;
            return {
              label:
                null === h || void 0 === h || null === (e = h.student) || void 0 === e
                  ? void 0
                  : e.name,
              value:
                null === h || void 0 === h || null === (l = h.student) || void 0 === l
                  ? void 0
                  : l._id,
            };
          }, [h]),
          se = (0, r.useMemo)(() => {
            var e, l;
            return {
              label:
                null === h || void 0 === h || null === (e = h.exam) || void 0 === e
                  ? void 0
                  : e.title,
              value:
                null === h || void 0 === h || null === (l = h.exam) || void 0 === l
                  ? void 0
                  : l._id,
            };
          }, [h]),
          re = (0, r.useMemo)(() => {
            var e, l;
            return {
              label:
                null === h || void 0 === h || null === (e = h.course) || void 0 === e
                  ? void 0
                  : e.title,
              value:
                null === h || void 0 === h || null === (l = h.course) || void 0 === l
                  ? void 0
                  : l._id,
            };
          }, [h]),
          ue =
            null === C || void 0 === C || null === (l = C.students) || void 0 === l
              ? void 0
              : l.find(
                  (e) =>
                    (null === e || void 0 === e ? void 0 : e._id) ===
                    (null === y || void 0 === y ? void 0 : y.value)
                ),
          ce = (0, r.useMemo)(
            () =>
              null !== h && void 0 !== h && h._id
                ? {
                    title: (null === h || void 0 === h ? void 0 : h.title) || '',
                    type: (null === h || void 0 === h ? void 0 : h.type) || '',
                    student: ae || {},
                    name:
                      (null === h || void 0 === h ? void 0 : h.name) ||
                      (null === ue || void 0 === ue ? void 0 : ue.name) ||
                      '',
                    phone:
                      (null === h || void 0 === h ? void 0 : h.phone) ||
                      (null === ue || void 0 === ue ? void 0 : ue.phone) ||
                      '',
                    email:
                      (null === h || void 0 === h ? void 0 : h.email) ||
                      (null === ue || void 0 === ue ? void 0 : ue.email) ||
                      '',
                    exam: se || {},
                    course: re || {},
                    is_email_required:
                      (null === h || void 0 === h ? void 0 : h.is_email_required) || !1,
                  }
                : {
                    name: (null === ue || void 0 === ue ? void 0 : ue.name) || '',
                    phone: (null === ue || void 0 === ue ? void 0 : ue.phone) || '',
                    email: (null === ue || void 0 === ue ? void 0 : ue.email) || '',
                  },
            [
              null === h || void 0 === h ? void 0 : h._id,
              null === h || void 0 === h ? void 0 : h.title,
              null === h || void 0 === h ? void 0 : h.type,
              null === h || void 0 === h ? void 0 : h.name,
              null === h || void 0 === h ? void 0 : h.phone,
              null === h || void 0 === h ? void 0 : h.email,
              null === h || void 0 === h ? void 0 : h.is_email_required,
              null === ue || void 0 === ue ? void 0 : ue.name,
              null === ue || void 0 === ue ? void 0 : ue.phone,
              null === ue || void 0 === ue ? void 0 : ue.email,
              ae,
              se,
              re,
            ]
          );
        (0, r.useEffect)(() => {
          var e, l, i, t, n, o;
          _({
            label:
              (null === h || void 0 === h || null === (e = h.student) || void 0 === e
                ? void 0
                : e.name) || '',
            value:
              (null === h || void 0 === h || null === (l = h.student) || void 0 === l
                ? void 0
                : l._id) || '',
          }),
            Z({
              label:
                (null === h || void 0 === h || null === (i = h.course) || void 0 === i
                  ? void 0
                  : i.title) || '',
              value:
                (null === h || void 0 === h || null === (t = h.course) || void 0 === t
                  ? void 0
                  : t._id) || '',
            }),
            I({
              label:
                (null === h || void 0 === h || null === (n = h.exam) || void 0 === n
                  ? void 0
                  : n.title) || '',
              value:
                (null === h || void 0 === h || null === (o = h.exam) || void 0 === o
                  ? void 0
                  : o._id) || '',
            }),
            te(null === h || void 0 === h ? void 0 : h.type),
            oe(null === h || void 0 === h ? void 0 : h.title);
        }, [
          null === h || void 0 === h || null === (i = h.course) || void 0 === i ? void 0 : i._id,
          null === h || void 0 === h || null === (t = h.course) || void 0 === t ? void 0 : t.title,
          null === h || void 0 === h || null === (n = h.exam) || void 0 === n ? void 0 : n._id,
          null === h || void 0 === h || null === (o = h.exam) || void 0 === o ? void 0 : o.title,
          null === h || void 0 === h || null === (d = h.student) || void 0 === d ? void 0 : d._id,
          null === h || void 0 === h || null === (a = h.student) || void 0 === a ? void 0 : a.name,
          null === h || void 0 === h ? void 0 : h.type,
          null === h || void 0 === h ? void 0 : h.title,
        ]);
        const ve = (0, T.mN)({ resolver: (0, z.t)(de), defaultValues: ce }),
          {
            reset: xe,
            handleSubmit: he,
            formState: { isSubmitting: pe },
          } = ve,
          me = () => {
            xe(ce);
          };
        (0, r.useEffect)(() => {
          xe(ce);
        }, [ce, xe]);
        const ge = he(async (e) => {
            const l = {
                ...e,
                title: ne,
                type: ie,
                exam: (null === E || void 0 === E ? void 0 : E.value) || null,
                course: (null === O || void 0 === O ? void 0 : O.value) || null,
                student: (null === y || void 0 === y ? void 0 : y.value) || null,
              },
              i = { state: l, dispatch: A, handleClose: b, handleClear: me },
              t = {
                state: l,
                certificateId: null === h || void 0 === h ? void 0 : h._id,
                dispatch: A,
                handleClose: b,
                handleClear: me,
              };
            null !== h && void 0 !== h && h._id ? A((0, k.ct)(t)) : A((0, k.zv)(i));
          }),
          je = [
            { label: 'Exam', value: 'exam' },
            { label: 'Course', value: 'course' },
            { label: 'Other', value: 'other' },
          ];
        (0, r.useEffect)(() => {
          const e = { page: 1, limit: 10, search: P, dispatch: A };
          A((0, J.Y)(e));
        }, [A, P]);
        const be = [
            ...((null === C || void 0 === C ? void 0 : C.students) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          Ae = (e) => {
            D(e.target.value);
          };
        (0, r.useEffect)(() => {
          const e = { page: 1, limit: 10, search: R, dispatch: A };
          A((0, G.Qg)(e));
        }, [A, R]);
        const fe = [
            ...((null === w || void 0 === w ? void 0 : w.exams) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          Ce = (e) => {
            F(e.target.value);
          };
        (0, r.useEffect)(() => {
          const e = { page: 1, limit: 10, search: ee, dispatch: A };
          A((0, Q.OM)(e));
        }, [A, ee]);
        const we = [
            ...((null === S || void 0 === S ? void 0 : S.courses) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          Se = (e) => {
            le(e.target.value);
          },
          ye = (0, X.jsxs)(v.A, {
            spacing: 3,
            sx: { p: 1, px: 0 },
            children: [
              (0, X.jsx)(v.A, {
                spacing: 1.5,
                children: (0, X.jsx)(K.tX, {
                  name: 'type',
                  size: 'medium',
                  label: 'Type',
                  required: !0,
                  onChange: (e) => te(e.target.value),
                  children:
                    null === je || void 0 === je
                      ? void 0
                      : je.map((e, l) => (0, X.jsx)(U.A, { value: e.value, children: e.label }, l)),
                }),
              }),
              'exam' === ie &&
                (0, X.jsx)(v.A, {
                  spacing: 1.5,
                  children: (0, X.jsx)(M.A, {
                    id: 'exam-select-demo',
                    sx: { width: '100%' },
                    options: fe,
                    autoHighlight: !0,
                    getOptionLabel: (e) => e.label,
                    isOptionEqualToValue: (e, l) => e.value === l.value,
                    renderOption: (e, l) =>
                      (0, X.jsx)(V.A, {
                        component: 'li',
                        sx: { '& > img': { mr: 2, flexShrink: 0 } },
                        ...e,
                        children: null === l || void 0 === l ? void 0 : l.label,
                      }),
                    value: E,
                    onChange: (e, l) => {
                      I({
                        value: (null === l || void 0 === l ? void 0 : l.value) || '',
                        label: (null === l || void 0 === l ? void 0 : l.label) || '',
                      });
                    },
                    renderInput: (e) =>
                      (0, X.jsx)(W.A, {
                        ...e,
                        label: 'Exam',
                        onChange: Ce,
                        inputProps: { ...e.inputProps },
                        size: 'medium',
                      }),
                  }),
                }),
              'course' === ie &&
                (0, X.jsx)(v.A, {
                  spacing: 1.5,
                  children: (0, X.jsx)(M.A, {
                    id: 'course-select-demo',
                    sx: { width: '100%' },
                    options: we,
                    autoHighlight: !0,
                    getOptionLabel: (e) => e.label,
                    isOptionEqualToValue: (e, l) => e.value === l.value,
                    renderOption: (e, l) =>
                      (0, X.jsx)(V.A, {
                        component: 'li',
                        sx: { '& > img': { mr: 2, flexShrink: 0 } },
                        ...e,
                        children: null === l || void 0 === l ? void 0 : l.label,
                      }),
                    value: O,
                    onChange: (e, l) => {
                      Z({
                        value: (null === l || void 0 === l ? void 0 : l.value) || '',
                        label: (null === l || void 0 === l ? void 0 : l.label) || '',
                      });
                    },
                    renderInput: (e) =>
                      (0, X.jsx)(W.A, {
                        ...e,
                        label: 'Course',
                        onChange: Se,
                        inputProps: { ...e.inputProps },
                        size: 'medium',
                      }),
                  }),
                }),
              (0, X.jsx)(v.A, {
                spacing: 1.5,
                children: (0, X.jsx)(K.o3, {
                  name: 'title',
                  label: 'Title',
                  type: 'text',
                  placeholder: 'Title',
                  onChange: (e) => oe(e.target.value),
                  required: !0,
                }),
              }),
              (0, X.jsx)(v.A, {
                spacing: 1.5,
                children: (0, X.jsx)(M.A, {
                  id: 'partner-select-demo',
                  sx: { width: '100%' },
                  options: be,
                  autoHighlight: !0,
                  getOptionLabel: (e) => e.label,
                  isOptionEqualToValue: (e, l) => e.value === l.value,
                  renderOption: (e, l) =>
                    (0, X.jsx)(V.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: null === l || void 0 === l ? void 0 : l.label,
                    }),
                  value: y,
                  onChange: (e, l) => {
                    _({
                      value: (null === l || void 0 === l ? void 0 : l.value) || '',
                      label: (null === l || void 0 === l ? void 0 : l.label) || '',
                    });
                  },
                  renderInput: (e) =>
                    (0, X.jsx)(W.A, {
                      ...e,
                      label: 'Student',
                      onChange: Ae,
                      inputProps: { ...e.inputProps },
                      size: 'medium',
                    }),
                }),
              }),
              (0, X.jsx)(v.A, {
                spacing: 1.5,
                children: (0, X.jsx)(K.o3, {
                  name: 'name',
                  label: 'Name',
                  type: 'text',
                  placeholder: 'Name',
                  required: !0,
                  disabled: null === y || void 0 === y ? void 0 : y.value,
                }),
              }),
              (0, X.jsx)(v.A, {
                spacing: 1.5,
                children: (0, X.jsx)(K.o3, {
                  name: 'phone',
                  type: 'number',
                  placeholder: 'Phone',
                  label: 'Phone',
                  required: !0,
                  disabled: null === y || void 0 === y ? void 0 : y.value,
                  onInput: (e) => {
                    const l = e.target.value.replace(/\D/g, '').slice(0, 10);
                    e.target.value = l;
                  },
                }),
              }),
              (0, X.jsx)(v.A, {
                spacing: 1.5,
                children: (0, X.jsx)(K.o3, {
                  name: 'email',
                  type: 'email',
                  placeholder: 'Email',
                  label: 'Email',
                  required: !0,
                  disabled: null === y || void 0 === y ? void 0 : y.value,
                }),
              }),
              (0, X.jsx)(v.A, {
                spacing: 1.5,
                children: (0, X.jsx)(K.b8, {
                  name: 'is_email_required',
                  label: 'Send certificate to email',
                }),
              }),
              (0, X.jsxs)(v.A, {
                direction: 'row',
                justifyContent: 'end',
                alignItems: 'center',
                spacing: 2,
                mb: 2,
                children: [
                  (0, X.jsx)(x.A, {
                    onClick: b,
                    variant: 'outlined',
                    size: 'medium',
                    children: 'Cancel',
                  }),
                  (0, X.jsx)(Y.A, {
                    type: 'submit',
                    variant: 'contained',
                    size: 'medium',
                    loading: pe || f,
                    color: 'success',
                    children: null !== h && void 0 !== h && h._id ? 'Update' : 'Create',
                  }),
                ],
              }),
            ],
          });
        return (0, X.jsx)('div', {
          children: (0, X.jsxs)(B.A, {
            fullScreen: j,
            open: u,
            onClose: b,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, X.jsx)(H.A, {
                id: 'responsive-dialog-title',
                children:
                  null !== h && void 0 !== h && h._id ? 'Update Certificate' : 'Create Certificate',
              }),
              (0, X.jsx)($.A, {
                sx: { minWidth: '450px' },
                children: (0, X.jsx)(K.Ay, { methods: ve, onSubmit: ge, children: ye }),
              }),
            ],
          }),
        });
      }
      var ee = i(38953),
        le = i(68738),
        ie = i(39652),
        te = i(97334),
        ne = i(94496),
        oe = i(26353),
        de = i(39336),
        ae = i(73705),
        se = i(6662),
        re = i(72831),
        ue = i(40846);
      function ce(e) {
        var l;
        let {
          row: i,
          selected: t,
          onSelectRow: n,
          onViewRow: o,
          onEditRow: d,
          onDeleteRow: a,
          loading: r,
          colSpan: u,
          handleEditClick: c,
          index: p,
          page: m,
          rowsPerPage: j,
          studentId: b,
          handleDownloadPDF: A,
          isUpdateAllowed: f,
          isDeleteAllowed: C,
        } = e;
        const {
          certificate_number: S,
          createdAt: y,
          title: _,
          name: D,
          phone: E,
          exam: R,
          email: F,
          student_exam: O,
          _id: L,
          image: T,
          country_code: z,
        } = i;
        console.log('row of student certificate', i);
        const Y = (0, s.wA)(),
          N = (0, w.C)(),
          q = (0, ue.f)(),
          M = z ? `+${z} ${E}` : E;
        return (0, X.jsxs)(X.Fragment, {
          children: [
            r
              ? (0, X.jsx)(le.A, {
                  children: (0, X.jsx)(ie.A, {
                    colSpan: u + 1,
                    align: 'center',
                    children: (0, X.jsx)(te.A, { size: '16px' }),
                  }),
                })
              : (0, X.jsxs)(le.A, {
                  hover: !0,
                  selected: t,
                  children: [
                    (0, X.jsx)(ie.A, {
                      children: (0, X.jsx)(ne.A, {
                        sx: { textTransform: 'capitalize', marginLeft: '5px' },
                        variant: 'caption',
                        children: (m - 1) * j + p + 1,
                      }),
                    }),
                    (0, X.jsx)(ie.A, {
                      children: (0, X.jsx)(oe.A, {
                        primary: (0, ae.ts)(y),
                        secondary: (0, ae.qi)(y),
                        primaryTypographyProps: { typography: 'body2', noWrap: !0 },
                        secondaryTypographyProps: {
                          mt: 0.5,
                          component: 'span',
                          typography: 'caption',
                        },
                      }),
                    }),
                    (0, X.jsx)(ie.A, { children: S }),
                    (0, X.jsx)(ie.A, {
                      children:
                        _ ||
                        (null === O || void 0 === O || null === (l = O.exam) || void 0 === l
                          ? void 0
                          : l.title),
                    }),
                    (0, X.jsx)(ie.A, { children: D }),
                    (0, X.jsx)(ie.A, { children: M }),
                    (0, X.jsx)(ie.A, { children: F }),
                    (0, X.jsx)(ie.A, {
                      sx: { width: '100%' },
                      children: (null === R || void 0 === R ? void 0 : R.title) || '------',
                    }),
                    (0, X.jsx)(ie.A, {
                      children: (null === R || void 0 === R ? void 0 : R.course) || '------',
                    }),
                    (0, X.jsx)(ie.A, {
                      children: (0, X.jsx)(x.A, {
                        variant: 'outlined',
                        onClick: A,
                        disabled: !(null !== T && void 0 !== T && T.url),
                        children: 'Download',
                      }),
                    }),
                    !b &&
                      (0, X.jsx)(ie.A, {
                        align: 'right',
                        sx: { px: 1 },
                        children: (0, X.jsx)(g.A, {
                          color: q.open ? 'inherit' : 'default',
                          onClick: q.onOpen,
                          children: (0, X.jsx)(P.A, { icon: 'eva:more-vertical-fill' }),
                        }),
                      }),
                  ],
                }),
            (0, X.jsx)(v.A, {
              display: 'none',
              children: (0, X.jsx)(re.A, { id: 'certificate-content', backgroundImage: se }),
            }),
            (0, X.jsxs)(ue.A, {
              open: q.open,
              onClose: q.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: [
                (0, X.jsx)(h.A, {
                  title: f ? 'Edit' : "You don't have permission",
                  children: (0, X.jsx)('span', {
                    children: (0, X.jsxs)(U.A, {
                      disabled: !f,
                      onClick: () => {
                        d(), q.onClose();
                      },
                      children: [(0, X.jsx)(P.A, { icon: 'solar:pen-bold' }), 'Edit'],
                    }),
                  }),
                }),
                (0, X.jsx)(de.A, { sx: { borderStyle: 'dashed' } }),
                (0, X.jsx)(h.A, {
                  title: C ? 'Delete' : "You don't have permission",
                  children: (0, X.jsx)('span', {
                    children: (0, X.jsxs)(U.A, {
                      disabled: !C,
                      onClick: () => {
                        N.onTrue(), q.onClose();
                      },
                      sx: { color: 'error.main' },
                      children: [(0, X.jsx)(P.A, { icon: 'solar:trash-bin-trash-bold' }), 'Delete'],
                    }),
                  }),
                }),
              ],
            }),
            (0, X.jsx)(I.T, {
              open: N.value,
              onClose: N.onFalse,
              title: 'Delete',
              content: `Are you sure want to delete '${S}' ?`,
              action: (0, X.jsx)(x.A, {
                variant: 'contained',
                color: 'error',
                onClick: () =>
                  ((e) => {
                    const l = { LmsExamCertificateId: e, dispatch: Y };
                    Y((0, k.iu)(l)), N.onFalse();
                  })(L),
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      var ve = i(51787),
        xe = i(13877);
      function he(e) {
        let {
          filters: l,
          onFilters: i,
          isSearchAvailable: t,
          setSelectedStudent: n,
          setSelectedExam: o,
          setSelectedCourse: d,
          studentId: a,
        } = e;
        const u = (0, ue.f)(),
          [c, x] = (0, r.useState)(''),
          [h, p] = (0, r.useState)(''),
          [m, g] = (0, r.useState)(''),
          j = (0, s.wA)(),
          {
            studentList: b,
            examList: A,
            courseList: f,
          } = (0, s.d4)((e) => ({
            studentList: e.student.students,
            examList: e.exam.exams,
            courseList: e.Course.course,
          })),
          { role: C } = (0, xe.B)(),
          w = (0, r.useCallback)(
            (e) => {
              i('name', e.target.value);
            },
            [i]
          ),
          S = [
            { label: 'All', value: '' },
            ...((null === b || void 0 === b ? void 0 : b.students) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          y = (e) => {
            x(e.target.value);
          };
        (0, r.useEffect)(() => {
          const e = { page: 1, search: c, limit: 10, school: '', student_type: '', dispatch: j };
          j((0, J.Y)(e));
        }, [j, c]);
        const _ = [
            { label: 'All', value: '' },
            ...((null === A || void 0 === A ? void 0 : A.exams) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          k = (e) => {
            p(e.target.value);
          };
        (0, r.useEffect)(() => {
          if (!a) {
            const e = { page: 1, search: h, limit: 10, dispatch: j };
            j((0, G.Qg)(e));
          }
        }, [j, a, h]);
        const D = [
            { label: 'All', value: '' },
            ...((null === f || void 0 === f ? void 0 : f.courses) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          E = (e) => {
            g(e.target.value);
          };
        return (
          (0, r.useEffect)(() => {
            if (!a) {
              const e = { page: 1, search: m, limit: 10, dispatch: j };
              j((0, Q.OM)(e));
            }
          }, [j, a, m]),
          (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsxs)(v.A, {
                spacing: 2,
                alignItems: { xs: 'flex-end', md: 'center' },
                justifyContent: 'end',
                direction: { xs: 'column', md: 'row' },
                sx: { p: 2.5, pr: { xs: 2.5, md: 1 } },
                children: [
                  t &&
                    (0, X.jsx)(v.A, {
                      direction: 'row',
                      alignItems: 'center',
                      spacing: 2,
                      flexGrow: 1,
                      sx: { width: '100%' },
                      lg: 3,
                      children: (0, X.jsx)(W.A, {
                        fullWidth: !0,
                        className: 'small-select',
                        onChange: w,
                        placeholder: 'Search a Exam',
                        InputProps: {
                          startAdornment: (0, X.jsx)(ve.A, {
                            position: 'start',
                            children: (0, X.jsx)(P.A, {
                              icon: 'eva:search-fill',
                              sx: { color: 'text.disabled' },
                            }),
                          }),
                        },
                      }),
                    }),
                  'super_admin' === C &&
                    !a &&
                    (0, X.jsxs)(X.Fragment, {
                      children: [
                        (0, X.jsx)(v.A, {
                          lg: 3,
                          children: (0, X.jsx)(M.A, {
                            id: 'country-select-demo',
                            sx: { width: 250 },
                            options: S,
                            autoHighlight: !0,
                            size: 'small',
                            className: 'small-select',
                            getOptionLabel: (e) => e.label,
                            onChange: (e, l) => {
                              n(l || '');
                            },
                            renderOption: (e, l) =>
                              (0, X.jsx)(V.A, {
                                component: 'li',
                                sx: { '& > img': { mr: 2, flexShrink: 0 } },
                                ...e,
                                children: l.label,
                              }),
                            renderInput: (e) =>
                              (0, X.jsx)(W.A, {
                                ...e,
                                label: 'Student',
                                onChange: y,
                                inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                              }),
                          }),
                        }),
                        (0, X.jsx)(v.A, {
                          lg: 3,
                          children: (0, X.jsx)(M.A, {
                            id: 'country-select-demo',
                            sx: { width: 250 },
                            options: _,
                            autoHighlight: !0,
                            size: 'small',
                            className: 'small-select',
                            getOptionLabel: (e) => e.label,
                            onChange: (e, l) => {
                              o(l || '');
                            },
                            renderOption: (e, l) =>
                              (0, X.jsx)(V.A, {
                                component: 'li',
                                sx: { '& > img': { mr: 2, flexShrink: 0 } },
                                ...e,
                                children: l.label,
                              }),
                            renderInput: (e) =>
                              (0, X.jsx)(W.A, {
                                ...e,
                                label: 'Exam',
                                onChange: k,
                                inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                              }),
                          }),
                        }),
                        (0, X.jsx)(v.A, {
                          lg: 3,
                          children: (0, X.jsx)(M.A, {
                            id: 'country-select-demo',
                            sx: { width: 250 },
                            options: D,
                            autoHighlight: !0,
                            size: 'small',
                            className: 'small-select',
                            getOptionLabel: (e) => e.label,
                            onChange: (e, l) => {
                              o(l || '');
                            },
                            renderOption: (e, l) =>
                              (0, X.jsx)(V.A, {
                                component: 'li',
                                sx: { '& > img': { mr: 2, flexShrink: 0 } },
                                ...e,
                                children: l.label,
                              }),
                            renderInput: (e) =>
                              (0, X.jsx)(W.A, {
                                ...e,
                                label: 'Course',
                                onChange: E,
                                inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                              }),
                          }),
                        }),
                      ],
                    }),
                ],
              }),
              (0, X.jsxs)(ue.A, {
                open: u.open,
                onClose: u.onClose,
                arrow: 'right-top',
                sx: { width: 140 },
                children: [
                  (0, X.jsxs)(U.A, {
                    onClick: () => {
                      u.onClose();
                    },
                    children: [
                      (0, X.jsx)(P.A, { icon: 'solar:printer-minimalistic-bold' }),
                      'Print',
                    ],
                  }),
                  (0, X.jsxs)(U.A, {
                    onClick: () => {
                      u.onClose();
                    },
                    children: [(0, X.jsx)(P.A, { icon: 'solar:import-bold' }), 'Import'],
                  }),
                  (0, X.jsxs)(U.A, {
                    onClick: () => {
                      u.onClose();
                    },
                    children: [(0, X.jsx)(P.A, { icon: 'solar:export-bold' }), 'Export'],
                  }),
                ],
              }),
            ],
          })
        );
      }
      var pe = i(26487),
        me = i(8555),
        ge = i(67902);
      function je(e) {
        let { filters: l, onFilters: i, onResetFilters: t, results: n, ...o } = e;
        const d = (e) => {
          i(e);
        };
        return (0, X.jsxs)(v.A, {
          spacing: 1.5,
          ...o,
          children: [
            (0, X.jsxs)(V.A, {
              sx: { typography: 'body2' },
              children: [
                (0, X.jsx)('strong', { children: n }),
                (0, X.jsx)(V.A, {
                  component: 'span',
                  sx: { color: 'text.secondary', ml: 0.25 },
                  children: 'results found',
                }),
              ],
            }),
            (0, X.jsxs)(v.A, {
              flexGrow: 1,
              spacing: 1,
              direction: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              children: [
                null === l || void 0 === l
                  ? void 0
                  : l.map((e, l) => {
                      var i, t, n, o;
                      return (0, X.jsxs)(X.Fragment, {
                        children: [
                          (0, X.jsx)(X.Fragment, {
                            children:
                              'string' === typeof e.value &&
                              (0, X.jsx)(
                                be,
                                {
                                  label: `${null === e || void 0 === e ? void 0 : e.title}:`,
                                  children: (0, X.jsx)(pe.A, {
                                    size: 'small',
                                    sx: { textTransform: 'capitalize' },
                                    label: null === e || void 0 === e ? void 0 : e.value,
                                    onDelete: () =>
                                      d(null === e || void 0 === e ? void 0 : e.title),
                                  }),
                                },
                                l
                              ),
                          }),
                          'Date' === e.title &&
                            (null === (i = e.value) || void 0 === i ? void 0 : i.from) &&
                            (null === (t = e.value) || void 0 === t ? void 0 : t.to) &&
                            (0, X.jsx)(
                              be,
                              {
                                label: `${e.title}:`,
                                children: (0, X.jsx)(pe.A, {
                                  size: 'small',
                                  sx: { textTransform: 'capitalize' },
                                  label: (0, ge.fT)(
                                    null === (n = e.value) || void 0 === n ? void 0 : n.from,
                                    null === (o = e.value) || void 0 === o ? void 0 : o.to
                                  ),
                                  onDelete: () => d(null === e || void 0 === e ? void 0 : e.title),
                                }),
                              },
                              l
                            ),
                        ],
                      });
                    }),
                (0, X.jsx)(x.A, {
                  color: 'error',
                  onClick: () => t('Reset'),
                  startIcon: (0, X.jsx)(P.A, { icon: 'solar:trash-bin-trash-bold' }),
                  children: 'Clear',
                }),
              ],
            }),
          ],
        });
      }
      function be(e) {
        let { label: l, children: i, sx: t, ...n } = e;
        return (0, X.jsxs)(v.A, {
          component: me.A,
          variant: 'outlined',
          spacing: 1,
          direction: 'row',
          sx: { p: 1, borderRadius: 1, overflow: 'hidden', borderStyle: 'dashed', ...t },
          ...n,
          children: [
            (0, X.jsx)(V.A, { component: 'span', sx: { typography: 'subtitle2' }, children: l }),
            (0, X.jsx)(v.A, { spacing: 1, direction: 'row', flexWrap: 'wrap', children: i }),
          ],
        });
      }
      const Ae = i(11238);
      function fe(e) {
        var l, i, t;
        let { studentId: L } = e;
        const { enqueueSnackbar: T } = (0, E.dh)(),
          z = (0, s.wA)(),
          Y = (0, R.Mp)(),
          N = (0, f.rd)(),
          q = (0, O.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          U = (0, w.C)(),
          {
            isCreateAllowed: M,
            isUpdateAllowed: V,
            isDeleteAllowed: W,
          } = (0, S.J)('STUDENT_CERTIFICATE'),
          [B, H] = (0, r.useState)(''),
          [$, G] = (0, r.useState)(''),
          [Q, J] = (0, r.useState)(''),
          {
            loading: K,
            studentCertificates: le,
            ExcelData: ie,
          } = (0, s.d4)((e) => ({
            loading: e.lmsExamCertificate.loading,
            studentCertificates: e.lmsExamCertificate.certificates,
            ExcelData: e.excel.ExcelData,
          })),
          [te, ne] = (0, r.useState)(!1),
          [oe, de] = (0, r.useState)({}),
          [ae, se] = (0, r.useState)(!1),
          [re, ue] = (0, r.useState)(''),
          [ve, xe] = (0, r.useState)(),
          [pe, me] = (0, r.useState)(),
          [ge, be] = (0, r.useState)([]),
          fe = null === le || void 0 === le ? void 0 : le.total,
          Ce = [
            { id: '', label: 'No.' },
            { id: 'createDate', label: 'Issued Date' },
            { id: 'certificate_number', label: 'Certificate Number' },
            { id: 'title', label: 'Title' },
            { id: 'name', label: 'Name' },
            { id: 'phone', label: 'Phone' },
            { id: 'email', label: 'email' },
            { id: 'exam', label: 'Exam' },
            { id: 'course', label: 'Course' },
            { id: 'download', label: 'Download' },
          ];
        L || Ce.push({ id: '', label: '' });
        const we = 'admin-studentCertificate',
          Se = sessionStorage.getItem(`rowsPerPage_${we}`);
        (0, r.useEffect)(() => {
          const e = {
            page: q.page + 1,
            search: pe || '',
            limit: Se || q.rowsPerPage || 5,
            student: L || (null === B || void 0 === B ? void 0 : B.value),
            exam: (null === $ || void 0 === $ ? void 0 : $.value) || '',
            course: (null === Q || void 0 === Q ? void 0 : Q.value) || '',
            dispatch: z,
          };
          z((0, k.au)(e));
        }, [
          z,
          pe,
          q.page,
          q.rowsPerPage,
          null === $ || void 0 === $ ? void 0 : $.value,
          B,
          Se,
          L,
          null === Q || void 0 === Q ? void 0 : Q.value,
        ]),
          (0, r.useEffect)(() => {
            le && be(null === le || void 0 === le ? void 0 : le.studentCertificates);
          }, [le]);
        const ye = [],
          _e =
            (null !== ge && void 0 !== ge && ge.length,
            !(null !== ge && void 0 !== ge && ge.length)),
          ke = (0, r.useCallback)(
            (e) => {
              const l = null === ge || void 0 === ge ? void 0 : ge.filter((l) => l.id !== e);
              T('Delete success!'),
                be(l),
                q.onUpdatePageDeleteRow(null === ye || void 0 === ye ? void 0 : ye.length);
            },
            [null === ye || void 0 === ye ? void 0 : ye.length, T, q, ge]
          ),
          Pe = (0, r.useCallback)(
            (e) => {
              N.push(C.f.dashboard.invoice.details(e));
            },
            [N]
          ),
          De = (e) => {
            switch (e) {
              case 'Status':
              default:
                break;
              case 'Student':
                H();
                break;
              case 'Student Exam':
                G();
                break;
              case 'Search':
                me();
                break;
              case 'Reset':
                H(), G(), me();
            }
          };
        (0, r.useEffect)(() => {
          const e = {
            module_type: 'student_certificate',
            search: pe,
            student: L || (null === B || void 0 === B ? void 0 : B.value),
            student_exam: (null === $ || void 0 === $ ? void 0 : $.value) || '',
            dispatch: z,
          };
          z((0, _.yC)(e));
        }, [
          z,
          pe,
          null === B || void 0 === B ? void 0 : B.value,
          null === $ || void 0 === $ ? void 0 : $.value,
          L,
        ]);
        const Ee = (0, o.map)(
          null === ie || void 0 === ie ? void 0 : ie.studentCertificates,
          (e, l) => {
            var i, t, o;
            return {
              ...e,
              sl: l,
              issued_date: n()(null === e || void 0 === e ? void 0 : e.issued_date).format(
                'DD-MM-YYYY'
              ),
              certificate_number: null === e || void 0 === e ? void 0 : e.certificate_number,
              title: null === e || void 0 === e ? void 0 : e.title,
              name: null === e || void 0 === e ? void 0 : e.name,
              phone: null === e || void 0 === e ? void 0 : e.phone,
              email: null === e || void 0 === e ? void 0 : e.email,
              exam:
                null === e || void 0 === e || null === (i = e.exam) || void 0 === i
                  ? void 0
                  : i.title,
              course:
                null === e || void 0 === e || null === (t = e.course) || void 0 === t
                  ? void 0
                  : t.title,
              student:
                null === e || void 0 === e || null === (o = e.student) || void 0 === o
                  ? void 0
                  : o.name,
            };
          }
        );
        (0, r.useEffect)(() => {
          if ((null === ve || void 0 === ve ? void 0 : ve.length) > 0) {
            const e = {
              state: {
                studentCertificateData:
                  null === ve || void 0 === ve
                    ? void 0
                    : ve.map((e) => ({
                        title: null === e || void 0 === e ? void 0 : e.Title,
                        name: null === e || void 0 === e ? void 0 : e.Name,
                        phone: null === e || void 0 === e ? void 0 : e.Phone,
                        email: null === e || void 0 === e ? void 0 : e.Email,
                      })),
              },
              dispatch: z,
            };
            z((0, k._1)(e));
          }
        }, [z, ve]);
        const { getRootProps: Ie, getInputProps: Re } = (0, a.VB)({
          multiple: !1,
          onDrop: (e) => {
            if (e && e.length > 0) {
              const l = e[0],
                i = new FileReader();
              (i.onload = (e) => {
                const l = e.target.result,
                  i = Ae.read(l, { type: 'array' }),
                  t = i.SheetNames[0],
                  n = i.Sheets[t],
                  o = Ae.utils.sheet_to_json(n);
                xe(o);
              }),
                i.readAsArrayBuffer(l);
            }
          },
        });
        return (0, X.jsxs)(X.Fragment, {
          children: [
            te && (0, X.jsx)(Z, { isUpdate: oe, setCertificateData: de, setOpen: ne, open: te }),
            ae && (0, X.jsx)(ee.A, { open: ae, setOpen: se, certificateData: re }),
            (0, X.jsx)(y.t, { title: 'Student Certificate' }),
            (0, X.jsxs)(p.A, {
              maxWidth: !Y.themeStretch && 'xl',
              children: [
                (0, X.jsx)(F.A, {
                  heading: 'Certificates',
                  links: [
                    { name: 'Dashboard', href: C.f.dashboard.root },
                    { name: 'Certificates' },
                  ],
                  action: (0, X.jsx)(X.Fragment, {
                    children:
                      !L &&
                      (0, X.jsxs)(v.A, {
                        spacing: 2,
                        flexDirection: 'row',
                        alignItems: 'center',
                        children: [
                          (0, X.jsxs)('div', {
                            ...Ie(),
                            children: [
                              (0, X.jsx)('input', { ...Re() }),
                              (0, X.jsxs)(x.A, {
                                variant: 'contained',
                                color: 'success',
                                children: [
                                  (0, X.jsx)(b.A, { sx: { marginRight: '5px' } }),
                                  'Upload File',
                                ],
                              }),
                            ],
                          }),
                          ie &&
                            (null === ie || void 0 === ie ? void 0 : ie.studentCertificates) &&
                            (null === ie ||
                            void 0 === ie ||
                            null === (l = ie.studentCertificates) ||
                            void 0 === l
                              ? void 0
                              : l.length) > 0 &&
                            (0, X.jsx)(x.A, {
                              sx: {
                                borderRadius: '8px',
                                padding: '6px 16px',
                                fontSize: '14px',
                                backgroundColor: '#fda92d',
                                ':hover': { backgroundColor: '#B66816' },
                              },
                              children: (0, X.jsxs)(d.CSVLink, {
                                data: Ee,
                                headers: [
                                  { label: 'sl No.', key: 'sl' },
                                  { label: 'Issued Date', key: 'issued_date' },
                                  { label: 'Certificate Number', key: 'certificate_number' },
                                  { label: 'Title', key: 'title' },
                                  { label: 'Name', key: 'name' },
                                  { label: 'Phone', key: 'phone' },
                                  { label: 'Email', key: 'email' },
                                  { label: 'Exam', key: 'exam' },
                                  { label: 'Course', key: 'course' },
                                  { label: 'Student', key: 'student' },
                                ],
                                filename: 'Student-certificate-List.csv',
                                style: {
                                  textDecoration: 'none',
                                  color: 'white',
                                  display: 'flex',
                                  alignItems: 'center',
                                },
                                children: [
                                  (0, X.jsx)(A.A, { sx: { marginRight: '5px' } }),
                                  ' Download (',
                                  null === ie || void 0 === ie
                                    ? void 0
                                    : ie.studentCertificates.length,
                                  ')',
                                ],
                              }),
                            }),
                          M &&
                            (0, X.jsx)(x.A, {
                              onClick: () => ne(!0),
                              variant: 'contained',
                              startIcon: (0, X.jsx)(P.A, { icon: 'mingcute:add-line' }),
                              children: 'Create Certificate',
                            }),
                        ],
                      }),
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, X.jsxs)(u.A, {
                  children: [
                    (0, X.jsx)(he, {
                      onFilters: (e, l) => me(l),
                      setSelectedStudent: H,
                      setSelectedExam: G,
                      setSelectedCourse: J,
                      studentId: L,
                      isSearchAvailable: !0,
                    }),
                    !(null !== q && void 0 !== q && q.dense) &&
                      ((null === B || void 0 === B ? void 0 : B.label) ||
                        (null === $ || void 0 === $ ? void 0 : $.label) ||
                        pe) &&
                      (0, X.jsx)(je, {
                        filters: [
                          {
                            title: 'Student',
                            value: null === B || void 0 === B ? void 0 : B.label,
                          },
                          {
                            title: 'Student Exam',
                            value: null === $ || void 0 === $ ? void 0 : $.label,
                          },
                          { title: 'Search', value: pe },
                        ],
                        onFilters: De,
                        onResetFilters: De,
                        results: null === ge || void 0 === ge ? void 0 : ge.length,
                        sx: { p: 2.5, pt: 0 },
                      }),
                    (0, X.jsxs)(j.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: [
                        (0, X.jsx)(O.Uv, {
                          dense: q.dense,
                          numSelected:
                            null === (i = q.selected) || void 0 === i ? void 0 : i.length,
                          rowCount: null === ge || void 0 === ge ? void 0 : ge.length,
                          onSelectAllRows: (e) => {
                            q.onSelectAllRows(
                              e,
                              ge.map((e) => e.id)
                            );
                          },
                          action: (0, X.jsxs)(v.A, {
                            direction: 'row',
                            children: [
                              (0, X.jsx)(h.A, {
                                title: 'Sent',
                                children: (0, X.jsx)(g.A, {
                                  color: 'primary',
                                  children: (0, X.jsx)(P.A, { icon: 'iconamoon:send-fill' }),
                                }),
                              }),
                              (0, X.jsx)(h.A, {
                                title: 'Download',
                                children: (0, X.jsx)(g.A, {
                                  color: 'primary',
                                  children: (0, X.jsx)(P.A, { icon: 'eva:download-outline' }),
                                }),
                              }),
                              (0, X.jsx)(h.A, {
                                title: 'Print',
                                children: (0, X.jsx)(g.A, {
                                  color: 'primary',
                                  children: (0, X.jsx)(P.A, {
                                    icon: 'solar:printer-minimalistic-bold',
                                  }),
                                }),
                              }),
                              (0, X.jsx)(h.A, {
                                title: 'Delete',
                                children: (0, X.jsx)(g.A, {
                                  color: 'primary',
                                  onClick: U.onTrue,
                                  children: (0, X.jsx)(P.A, { icon: 'solar:trash-bin-trash-bold' }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, X.jsx)(D.A, {
                          children: (0, X.jsxs)(c.A, {
                            size: q.dense ? 'small' : 'medium',
                            sx: { minWidth: 800 },
                            children: [
                              (0, X.jsx)(O.er, {
                                order: q.order,
                                orderBy: q.orderBy,
                                headLabel: Ce,
                                rowCount: null === ge || void 0 === ge ? void 0 : ge.length,
                                numSelected:
                                  null === (t = q.selected) || void 0 === t ? void 0 : t.length,
                                onSort: q.onSort,
                              }),
                              (0, X.jsx)(m.A, {
                                children: (ge || []).map((e, l) => {
                                  var i;
                                  return (0, X.jsx)(
                                    ce,
                                    {
                                      isUpdateAllowed: V,
                                      isDeleteAllowed: W,
                                      index: l,
                                      page: q.page + 1,
                                      rowsPerPage: Se || q.rowsPerPage || 5,
                                      row: e,
                                      selected:
                                        null === q ||
                                        void 0 === q ||
                                        null === (i = q.selected) ||
                                        void 0 === i
                                          ? void 0
                                          : i.includes(e.id),
                                      onSelectRow: () => q.onSelectRow(e.id),
                                      onViewRow: () => Pe(e.id),
                                      onEditRow: () => {
                                        return (l = e), ne(!0), void de(l);
                                        var l;
                                      },
                                      onDeleteRow: () => ke(e.id),
                                      loading: K,
                                      colSpan: null === Ce || void 0 === Ce ? void 0 : Ce.length,
                                      studentId: L,
                                      handleDownloadPDF: () => {
                                        var l;
                                        (l = e) && (se(!0), ue(l));
                                      },
                                    },
                                    e.id
                                  );
                                }),
                              }),
                              (0, X.jsx)(O.Sm, { notFound: _e }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, X.jsx)(O.We, {
                      count: fe || 0,
                      page: q.page,
                      rowsPerPage: q.rowsPerPage,
                      onPageChange: q.onChangePage,
                      onRowsPerPageChange: q.onChangeRowsPerPage,
                      dense: q.dense,
                      onChangeDense: q.onChangeDense,
                      identifier: we,
                    }),
                  ],
                }),
              ],
            }),
            (0, X.jsx)(I.T, {
              open: U.value,
              onClose: U.onFalse,
              title: 'Delete',
              content: (0, X.jsxs)(X.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, X.jsxs)('strong', { children: [' ', q.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, X.jsx)(x.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  U.onFalse();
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
//# sourceMappingURL=6283.a6ea933a.chunk.js.map
