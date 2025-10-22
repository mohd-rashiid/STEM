'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [5690],
  {
    15690: (e, n, l) => {
      l.r(n), l.d(n, { default: () => ae });
      var o = l(65043),
        i = l(73216),
        t = l(79456),
        s = l(19252),
        r = l(74600),
        a = l(12110),
        d = l(94496),
        c = l(22590),
        x = l(11177),
        u = l(29070),
        h = l(83858),
        p = l(71806),
        v = l(49633),
        m = l(77739),
        g = l(73460),
        j = l(71716),
        A = l(79650),
        w = l(67132),
        f = l(59229),
        b = l(77804),
        y = l(69600),
        C = l(94857),
        S = l(70074),
        k = l(7805),
        P = l(39336),
        D = l(68738),
        E = l(94814),
        _ = l(39652),
        R = l(97334),
        F = l(26353),
        W = l(26487),
        I = l(13877),
        q = l(73705),
        T = l(40846),
        z = l(70579);
      function O(e) {
        let {
          row: n,
          selected: l,
          onSelectRow: o,
          onViewRow: i,
          onEditRow: s,
          onDeleteRow: r,
          loading: a,
          colSpan: c,
          handleEditClick: u,
          index: h,
          page: p,
          rowsPerPage: m,
        } = e;
        const {
            question: g,
            createdAt: A,
            answer: w,
            content_type: y,
            _id: C,
            multi_options: k,
          } = n,
          O = (0, t.wA)(),
          B = (0, f.C)(),
          N = (0, T.f)(),
          { role: L } = (0, I.B)();
        console.log(L);
        return (0, z.jsxs)(z.Fragment, {
          children: [
            a
              ? (0, z.jsx)(D.A, {
                  children: (0, z.jsx)(_.A, {
                    colSpan: c + 1,
                    align: 'center',
                    children: (0, z.jsx)(R.A, { size: '16px' }),
                  }),
                })
              : (0, z.jsxs)(D.A, {
                  hover: !0,
                  selected: l,
                  children: [
                    (0, z.jsx)(_.A, {
                      children: (0, z.jsx)(d.A, {
                        sx: { textTransform: 'capitalize', marginLeft: '5px' },
                        variant: 'caption',
                        children: (p - 1) * m + h + 1,
                      }),
                    }),
                    (0, z.jsx)(_.A, {
                      children: (0, z.jsx)(F.A, {
                        primary: (0, q.ts)(A),
                        secondary: (0, q.qi)(A),
                        primaryTypographyProps: { typography: 'body2', noWrap: !0 },
                        secondaryTypographyProps: {
                          mt: 0.5,
                          component: 'span',
                          typography: 'caption',
                        },
                      }),
                    }),
                    (0, z.jsx)(_.A, { children: g }),
                    (0, z.jsx)(_.A, {
                      children: (0, z.jsx)(W.A, {
                        label: y,
                        variant: 'outlined',
                        color: 'primary',
                      }),
                    }),
                    (0, z.jsx)(_.A, { children: w }),
                    (0, z.jsx)(_.A, {
                      children:
                        null === k || void 0 === k
                          ? void 0
                          : k.map((e, n) =>
                              (0, z.jsx)(
                                W.A,
                                {
                                  sx: { mr: 1, mb: 1 },
                                  size: 'small',
                                  label: e,
                                  variant: 'outlined',
                                  color: 'info',
                                },
                                n
                              )
                            ),
                    }),
                    (0, z.jsx)(_.A, {
                      align: 'right',
                      sx: { px: 1 },
                      children: (0, z.jsx)(j.A, {
                        color: N.open ? 'inherit' : 'default',
                        onClick: N.onOpen,
                        children: (0, z.jsx)(b.A, { icon: 'eva:more-vertical-fill' }),
                      }),
                    }),
                  ],
                }),
            (0, z.jsxs)(T.A, {
              open: N.open,
              onClose: N.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: [
                (0, z.jsxs)(E.A, {
                  onClick: () => u(n),
                  children: [(0, z.jsx)(b.A, { icon: 'solar:pen-bold' }), 'Edit'],
                }),
                (0, z.jsx)(P.A, { sx: { borderStyle: 'dashed' } }),
                (0, z.jsxs)(E.A, {
                  onClick: () => {
                    B.onTrue(), N.onClose();
                  },
                  sx: { color: 'error.main' },
                  children: [(0, z.jsx)(b.A, { icon: 'solar:trash-bin-trash-bold' }), 'Delete'],
                }),
              ],
            }),
            (0, z.jsx)(S.T, {
              open: B.value,
              onClose: B.onFalse,
              title: 'Delete',
              content: `Are you sure want to delete '${g}' ?`,
              action: (0, z.jsx)(v.A, {
                variant: 'contained',
                color: 'error',
                onClick: () =>
                  ((e) => {
                    const n = { ExamContentId: e, dispatch: O };
                    console.log(e), O((0, x.qX)(n)), B.onFalse();
                  })(C),
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      var B = l(80899),
        N = l(24858),
        L = l(18403),
        U = l(38246),
        M = l(26240),
        Q = l(30344),
        $ = l(78632),
        V = l(17642),
        G = l(5174),
        K = l(8555),
        Y = l(67784),
        X = l(96446),
        H = l(83462),
        J = l(4219),
        Z = l(35316),
        ee = l(77105);
      function ne(e) {
        let { open: n, setOpen: l, isUpdate: s, setOpenExamContentId: a } = e;
        const d = (0, M.A)(),
          c = (0, Q.A)(d.breakpoints.down('md')),
          { role: u } = (0, I.B)(),
          h = (0, i.g)();
        console.log(u);
        const p = () => {
            l(!1), a({});
          },
          m = (0, t.wA)(),
          { loading: g, courseList: j } = (0, t.d4)((e) => ({
            loading: e.country.loading,
            courseList: e.Course.course,
          })),
          [A, w] = (0, o.useState)([]),
          [f, b] = (0, o.useState)(''),
          [y, C] = (0, o.useState)(''),
          [S, k] = (0, o.useState)('');
        console.log(y), console.log(j);
        const P = B.Ik().shape({ question: B.Yj(), answer: B.Yj(), priority: B.ai() });
        console.log(s);
        const D = (0, o.useMemo)(
          () =>
            null !== s && void 0 !== s && s._id
              ? {
                  question: (null === s || void 0 === s ? void 0 : s.question) || '',
                  answer: (null === s || void 0 === s ? void 0 : s.answer) || '',
                  priority: (null === s || void 0 === s ? void 0 : s.priority) || '',
                  content_type: (null === s || void 0 === s ? void 0 : s.content_type) || '',
                }
              : { question: '', answer: '', priority: '', content_type: '' },
          [
            null === s || void 0 === s ? void 0 : s._id,
            null === s || void 0 === s ? void 0 : s.question,
            null === s || void 0 === s ? void 0 : s.answer,
            null === s || void 0 === s ? void 0 : s.priority,
            null === s || void 0 === s ? void 0 : s.content_type,
          ]
        );
        (0, o.useEffect)(() => {
          null !== s && void 0 !== s && s._id
            ? (C(null === s || void 0 === s ? void 0 : s.answer),
              w(null === s || void 0 === s ? void 0 : s.multi_options),
              k(null === s || void 0 === s ? void 0 : s.content_type))
            : (w([]), C(''), k(''));
        }, [s]);
        const _ = (0, N.mN)({ resolver: (0, L.t)(P), defaultValues: D }),
          {
            reset: R,
            handleSubmit: F,
            formState: { isSubmitting: q, errors: T },
          } = _;
        console.log(T);
        const O = () => {
            R(D);
          },
          ne = F(async (e) => {
            const n = {
                state: {
                  ...e,
                  multi_options: A,
                  answer: y,
                  content_type: S,
                  exam: null === h || void 0 === h ? void 0 : h.id,
                },
                dispatch: m,
                handleClose: p,
                handleClear: O,
              },
              l = {
                state: {
                  ...e,
                  multi_options: A,
                  answer: y,
                  content_type: S,
                  exam: null === h || void 0 === h ? void 0 : h.id,
                },
                ExamContentId: null === s || void 0 === s ? void 0 : s._id,
                dispatch: m,
                handleClose: p,
                handleClear: O,
              };
            null !== s && void 0 !== s && s._id ? m((0, x.o2)(l)) : m((0, x.lD)(n)), p(), O();
          });
        (0, o.useEffect)(() => {
          R({});
        }, [R]);
        const le = (0, z.jsxs)(r.A, {
          spacing: 3,
          sx: { p: 1, px: 0 },
          children: [
            (0, z.jsx)(r.A, {
              spacing: 1.5,
              sx: { flexDirection: 'row' },
              children: (0, z.jsx)(ee.o3, {
                name: 'priority',
                label: 'Priority',
                type: 'number',
                placeholder: 'Priority',
              }),
            }),
            (0, z.jsx)(r.A, {
              spacing: 1.5,
              children: (0, z.jsxs)($.A, {
                size: 'small',
                className: 'small-select',
                children: [
                  (0, z.jsx)(V.A, {
                    sx: { backgroundColor: 'white' },
                    required: !0,
                    children: 'Question Type',
                  }),
                  (0, z.jsx)(G.A, {
                    value: S,
                    onChange: (e) => {
                      k(e.target.value);
                    },
                    children: [{ label: 'Optional', value: 'optional' }].map((e) =>
                      (0, z.jsx)(
                        E.A,
                        {
                          title: null === e || void 0 === e ? void 0 : e.label,
                          value: e.value,
                          children: null === e || void 0 === e ? void 0 : e.label,
                        },
                        e.value
                      )
                    ),
                  }),
                ],
              }),
            }),
            (0, z.jsx)(r.A, {
              spacing: 1.5,
              sx: { flexDirection: 'row' },
              children: (0, z.jsx)(ee.o3, {
                name: 'question',
                label: 'Question',
                type: 'text',
                required: !0,
                placeholder: 'Question',
              }),
            }),
            (0, z.jsx)(r.A, {
              spacing: 1.5,
              children: (0, z.jsxs)(K.A, {
                style: {
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  listStyle: 'none',
                  padding: '0px',
                  margin: 0,
                },
                component: 'ul',
                children: [
                  (0, z.jsx)(r.A, {
                    children: (0, z.jsx)(Y.A, {
                      value: f,
                      onChange: (e) => {
                        b(e.target.value);
                      },
                      onKeyPress: (e) => {
                        if ('Enter' === e.key && '' !== f.trim()) {
                          A.includes(f.trim()) || w([...A, f.trim()]), b(''), e.preventDefault();
                        }
                      },
                      label: 'Multi Options',
                      variant: 'outlined',
                      required: (null === A || void 0 === A ? void 0 : A.length) <= 0,
                    }),
                  }),
                  (null === A || void 0 === A ? void 0 : A.length) >= 1 &&
                    (0, z.jsx)(X.A, {
                      display: 'flex',
                      flexWrap: 'wrap',
                      mt: 1,
                      children: A.map((e) => {
                        return (0, z.jsx)(
                          W.A,
                          {
                            label: e,
                            onDelete:
                              ((n = e),
                              () => {
                                w((e) => e.filter((e) => e !== n));
                              }),
                            sx: { marginRight: '5px', mb: 1, width: 'max-content' },
                          },
                          e.key
                        );
                        var n;
                      }),
                    }),
                ],
              }),
            }),
            (0, z.jsx)(r.A, {
              spacing: 1.5,
              children: (0, z.jsxs)($.A, {
                size: 'small',
                className: 'small-select',
                error: T.answer && A.length > 0,
                children: [
                  (0, z.jsx)(V.A, {
                    sx: { backgroundColor: 'white' },
                    required: !0,
                    children: 'Answer',
                  }),
                  (0, z.jsx)(G.A, {
                    value: y,
                    onChange: (e) => {
                      C(e.target.value);
                    },
                    children: A.map((e) => (0, z.jsx)(E.A, { title: e, value: e, children: e }, e)),
                  }),
                ],
              }),
            }),
            (0, z.jsxs)(r.A, {
              direction: 'row',
              justifyContent: 'end',
              spacing: 1,
              sx: { marginBottom: '1rem', alignItems: 'center' },
              children: [
                (0, z.jsx)(v.A, { variant: 'outlined', onClick: p, children: 'Close' }),
                (0, z.jsx)(U.A, {
                  type: 'submit',
                  variant: 'contained',
                  size: 'medium',
                  loading: q || g,
                  sx: { color: 'white' },
                  color: 'warning',
                  children: 'Submit Form',
                }),
              ],
            }),
          ],
        });
        return (0, z.jsx)('div', {
          children: (0, z.jsxs)(H.A, {
            fullScreen: c,
            open: n,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, z.jsx)(J.A, {
                id: 'responsive-dialog-title',
                children:
                  null !== s && void 0 !== s && s._id
                    ? 'Update Exam Content'
                    : 'Create Exam Content',
              }),
              (0, z.jsx)(Z.A, {
                sx: { minWidth: '500px' },
                children: (0, z.jsx)(ee.Ay, { methods: _, onSubmit: ne, children: le }),
              }),
            ],
          }),
        });
      }
      var le = l(51787);
      function oe(e) {
        let { filters: n, onFilters: l, isSearchAvailable: i, setSelectedSchool: t } = e;
        const s = (0, T.f)(),
          a = (0, o.useCallback)(
            (e) => {
              l('name', e.target.value);
            },
            [l]
          );
        return (0, z.jsxs)(z.Fragment, {
          children: [
            (0, z.jsx)(r.A, {
              spacing: 2,
              alignItems: { xs: 'flex-end', md: 'center' },
              justifyContent: 'end',
              direction: { xs: 'column', md: 'row' },
              sx: { p: 2.5, pr: { xs: 2.5, md: 1 } },
              children:
                i &&
                (0, z.jsx)(r.A, {
                  direction: 'row',
                  alignItems: 'center',
                  spacing: 2,
                  flexGrow: 1,
                  sx: { width: '50%' },
                  lg: 3,
                  children: (0, z.jsx)(Y.A, {
                    fullWidth: !0,
                    className: 'small-select',
                    value: n.name,
                    onChange: a,
                    placeholder: 'Search a Content',
                    InputProps: {
                      startAdornment: (0, z.jsx)(le.A, {
                        position: 'start',
                        children: (0, z.jsx)(b.A, {
                          icon: 'eva:search-fill',
                          sx: { color: 'text.disabled' },
                        }),
                      }),
                    },
                  }),
                }),
            }),
            (0, z.jsxs)(T.A, {
              open: s.open,
              onClose: s.onClose,
              arrow: 'right-top',
              sx: { width: 140 },
              children: [
                (0, z.jsxs)(E.A, {
                  onClick: () => {
                    s.onClose();
                  },
                  children: [(0, z.jsx)(b.A, { icon: 'solar:printer-minimalistic-bold' }), 'Print'],
                }),
                (0, z.jsxs)(E.A, {
                  onClick: () => {
                    s.onClose();
                  },
                  children: [(0, z.jsx)(b.A, { icon: 'solar:import-bold' }), 'Import'],
                }),
                (0, z.jsxs)(E.A, {
                  onClick: () => {
                    s.onClose();
                  },
                  children: [(0, z.jsx)(b.A, { icon: 'solar:export-bold' }), 'Export'],
                }),
              ],
            }),
          ],
        });
      }
      var ie = l(67902);
      function te(e) {
        let { filters: n, onFilters: l, onResetFilters: o, results: i, ...t } = e;
        const s = (e) => {
          l(e);
        };
        return (0, z.jsxs)(r.A, {
          spacing: 1.5,
          ...t,
          children: [
            (0, z.jsxs)(X.A, {
              sx: { typography: 'body2' },
              children: [
                (0, z.jsx)('strong', { children: i }),
                (0, z.jsx)(X.A, {
                  component: 'span',
                  sx: { color: 'text.secondary', ml: 0.25 },
                  children: 'results found',
                }),
              ],
            }),
            (0, z.jsxs)(r.A, {
              flexGrow: 1,
              spacing: 1,
              direction: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              children: [
                null === n || void 0 === n
                  ? void 0
                  : n.map((e, n) => {
                      var l, o, i, t;
                      return (0, z.jsxs)(z.Fragment, {
                        children: [
                          (0, z.jsx)(z.Fragment, {
                            children:
                              'string' === typeof e.value &&
                              (0, z.jsx)(
                                se,
                                {
                                  label: `${null === e || void 0 === e ? void 0 : e.title}:`,
                                  children: (0, z.jsx)(W.A, {
                                    size: 'small',
                                    sx: { textTransform: 'capitalize' },
                                    label: null === e || void 0 === e ? void 0 : e.value,
                                    onDelete: () =>
                                      s(null === e || void 0 === e ? void 0 : e.title),
                                  }),
                                },
                                n
                              ),
                          }),
                          'Date' === e.title &&
                            (null === (l = e.value) || void 0 === l ? void 0 : l.from) &&
                            (null === (o = e.value) || void 0 === o ? void 0 : o.to) &&
                            (0, z.jsx)(
                              se,
                              {
                                label: `${e.title}:`,
                                children: (0, z.jsx)(W.A, {
                                  size: 'small',
                                  sx: { textTransform: 'capitalize' },
                                  label: (0, ie.fT)(
                                    null === (i = e.value) || void 0 === i ? void 0 : i.from,
                                    null === (t = e.value) || void 0 === t ? void 0 : t.to
                                  ),
                                  onDelete: () => s(null === e || void 0 === e ? void 0 : e.title),
                                }),
                              },
                              n
                            ),
                        ],
                      });
                    }),
                (0, z.jsx)(v.A, {
                  color: 'error',
                  onClick: () => o('Reset'),
                  startIcon: (0, z.jsx)(b.A, { icon: 'solar:trash-bin-trash-bold' }),
                  children: 'Clear',
                }),
              ],
            }),
          ],
        });
      }
      function se(e) {
        let { label: n, children: l, sx: o, ...i } = e;
        return (0, z.jsxs)(r.A, {
          component: K.A,
          variant: 'outlined',
          spacing: 1,
          direction: 'row',
          sx: { p: 1, borderRadius: 1, overflow: 'hidden', borderStyle: 'dashed', ...o },
          ...i,
          children: [
            (0, z.jsx)(X.A, { component: 'span', sx: { typography: 'subtitle2' }, children: n }),
            (0, z.jsx)(r.A, { spacing: 1, direction: 'row', flexWrap: 'wrap', children: l }),
          ],
        });
      }
      function re() {
        var e, n;
        const { enqueueSnackbar: l } = (0, C.dh)(),
          d = (0, t.wA)(),
          h = (0, u.Mp)(),
          P = (0, i.g)(),
          D = (0, w.rd)(),
          E = (0, k.K2)({ defaultOrderBy: 'createdAt' }),
          _ = (0, f.C)(),
          [R, F] = (0, o.useState)(''),
          { loading: W, examContents: I } = (0, t.d4)((e) => ({
            loading: e.exam.loading,
            examContents: e.exam.examContents,
          }));
        console.log(I);
        const [q, T] = (0, o.useState)(!1),
          [B, N] = (0, o.useState)({}),
          [L, U] = (0, o.useState)(),
          [M, Q] = (0, o.useState)('school');
        console.log(Q);
        const [$, V] = (0, o.useState)([]),
          G = null === I || void 0 === I ? void 0 : I.total,
          K = 'admin-examContent',
          Y = sessionStorage.getItem(`rowsPerPage_${K}`),
          X = [
            { id: '', label: 'No.' },
            { id: 'createDate', label: 'Date' },
            { id: 'question', label: 'Question' },
            { id: 'content_type', label: 'Content Type' },
            { id: 'answer', label: 'Answer' },
            { id: 'multi_options', label: 'Options' },
            { id: '', label: '' },
          ];
        console.log(P.id),
          (0, o.useEffect)(() => {
            const e = {
              page: E.page + 1,
              search: L || '',
              limit: Y || E.rowsPerPage,
              exam: P.id,
              school: null === R || void 0 === R ? void 0 : R.value,
              dispatch: d,
            };
            d((0, x.L6)(e));
          }, [d, L, Y, E.page, E.rowsPerPage, P.id, null === R || void 0 === R ? void 0 : R.value]),
          (0, o.useEffect)(() => {
            V(null === I || void 0 === I ? void 0 : I.examContents);
          }, [I]);
        const H = [],
          J = (null !== $ && void 0 !== $ && $.length, !(null !== $ && void 0 !== $ && $.length)),
          Z = (0, o.useCallback)(
            (e) => {
              const n = null === $ || void 0 === $ ? void 0 : $.filter((n) => n.id !== e);
              l('Delete success!'),
                V(n),
                E.onUpdatePageDeleteRow(null === H || void 0 === H ? void 0 : H.length);
            },
            [null === H || void 0 === H ? void 0 : H.length, l, E, $]
          ),
          ee = (0, o.useCallback)(
            (e) => {
              D.push(c.f.dashboard.invoice.edit(e));
            },
            [D]
          ),
          le = (0, o.useCallback)(
            (e) => {
              D.push(c.f.dashboard.invoice.details(e));
            },
            [D]
          ),
          ie = (e) => {
            e && N(e), T(!0);
          },
          se = (e) => {
            switch (e) {
              case 'Status':
              default:
                break;
              case 'School':
                F();
                break;
              case 'Search':
                U();
                break;
              case 'Reset':
                F(), U();
            }
          };
        return (0, z.jsxs)(z.Fragment, {
          children: [
            q && (0, z.jsx)(ne, { isUpdate: B, setOpenExamContentId: N, setOpen: T, open: q }),
            (0, z.jsx)(s.A, {
              maxWidth: !h.themeStretch && 'xl',
              style: { padding: '0px' },
              children: (0, z.jsxs)(a.A, {
                children: [
                  (0, z.jsx)(r.A, {
                    sx: { alignItems: 'flex-end', margin: '1rem' },
                    children: (0, z.jsx)(v.A, {
                      sx: { width: '200px' },
                      onClick: () => T(!0),
                      variant: 'contained',
                      startIcon: (0, z.jsx)(b.A, { icon: 'mingcute:add-line' }),
                      children: 'New Exam Content',
                    }),
                  }),
                  (0, z.jsx)(oe, {
                    filters: M,
                    onFilters: (e, n) => U(n),
                    setSelectedSchool: F,
                    isSearchAvailable: !0,
                  }),
                  !(null !== E && void 0 !== E && E.dense) &&
                    ((null === R || void 0 === R ? void 0 : R.label) || L) &&
                    (0, z.jsx)(te, {
                      filters: [
                        { title: 'School', value: null === R || void 0 === R ? void 0 : R.label },
                        { title: 'Search', value: L },
                      ],
                      onFilters: se,
                      onResetFilters: se,
                      results: null === $ || void 0 === $ ? void 0 : $.length,
                      sx: { p: 2.5, pt: 0 },
                    }),
                  (0, z.jsxs)(A.A, {
                    sx: { position: 'relative', overflow: 'unset' },
                    children: [
                      (0, z.jsx)(k.Uv, {
                        dense: E.dense,
                        numSelected: null === (e = E.selected) || void 0 === e ? void 0 : e.length,
                        rowCount: null === $ || void 0 === $ ? void 0 : $.length,
                        onSelectAllRows: (e) => {
                          E.onSelectAllRows(
                            e,
                            $.map((e) => e.id)
                          );
                        },
                        action: (0, z.jsxs)(r.A, {
                          direction: 'row',
                          children: [
                            (0, z.jsx)(m.A, {
                              title: 'Sent',
                              children: (0, z.jsx)(j.A, {
                                color: 'primary',
                                children: (0, z.jsx)(b.A, { icon: 'iconamoon:send-fill' }),
                              }),
                            }),
                            (0, z.jsx)(m.A, {
                              title: 'Download',
                              children: (0, z.jsx)(j.A, {
                                color: 'primary',
                                children: (0, z.jsx)(b.A, { icon: 'eva:download-outline' }),
                              }),
                            }),
                            (0, z.jsx)(m.A, {
                              title: 'Print',
                              children: (0, z.jsx)(j.A, {
                                color: 'primary',
                                children: (0, z.jsx)(b.A, {
                                  icon: 'solar:printer-minimalistic-bold',
                                }),
                              }),
                            }),
                            (0, z.jsx)(m.A, {
                              title: 'Delete',
                              children: (0, z.jsx)(j.A, {
                                color: 'primary',
                                onClick: _.onTrue,
                                children: (0, z.jsx)(b.A, { icon: 'solar:trash-bin-trash-bold' }),
                              }),
                            }),
                          ],
                        }),
                      }),
                      (0, z.jsx)(y.A, {
                        children: (0, z.jsxs)(p.A, {
                          size: E.dense ? 'small' : 'medium',
                          sx: { minWidth: 800 },
                          children: [
                            (0, z.jsx)(k.er, {
                              order: E.order,
                              orderBy: E.orderBy,
                              headLabel: X,
                              rowCount: null === $ || void 0 === $ ? void 0 : $.length,
                              numSelected:
                                null === (n = E.selected) || void 0 === n ? void 0 : n.length,
                              onSort: E.onSort,
                            }),
                            (0, z.jsx)(g.A, {
                              children: ($ || []).map((e, n) => {
                                var l;
                                return (0, z.jsx)(
                                  O,
                                  {
                                    index: n,
                                    page: E.page + 1,
                                    rowsPerPage: Y || E.rowsPerPage || 5,
                                    handleEditClick: ie,
                                    row: e,
                                    selected:
                                      null === E ||
                                      void 0 === E ||
                                      null === (l = E.selected) ||
                                      void 0 === l
                                        ? void 0
                                        : l.includes(e.id),
                                    onSelectRow: () => E.onSelectRow(e.id),
                                    onViewRow: () => le(e.id),
                                    onEditRow: () => ee(e.id),
                                    onDeleteRow: () => Z(e.id),
                                    loading: W,
                                    colSpan: null === X || void 0 === X ? void 0 : X.length,
                                  },
                                  e.id
                                );
                              }),
                            }),
                            (0, z.jsx)(k.Sm, { notFound: J }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  (0, z.jsx)(k.We, {
                    count: G || 0,
                    page: E.page,
                    rowsPerPage: E.rowsPerPage,
                    onPageChange: E.onChangePage,
                    onRowsPerPageChange: E.onChangeRowsPerPage,
                    dense: E.dense,
                    onChangeDense: E.onChangeDense,
                    identifier: K,
                  }),
                ],
              }),
            }),
            (0, z.jsx)(S.T, {
              open: _.value,
              onClose: _.onFalse,
              title: 'Delete',
              content: (0, z.jsxs)(z.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, z.jsxs)('strong', { children: [' ', E.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, z.jsx)(v.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  _.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      function ae() {
        var e;
        const n = (0, u.Mp)(),
          l = (0, i.g)(),
          p = (0, t.wA)(),
          { ExamDetails: v } = (0, t.d4)((e) => ({
            loading: e.exam.loading,
            ExamDetails: e.exam.examDetails,
          }));
        return (
          console.log(l.id),
          (0, o.useEffect)(() => {
            const e = { ExamId: l.id, dispatch: p };
            p((0, x.sw)(e));
          }, [p, l.id]),
          (0, z.jsxs)(s.A, {
            maxWidth: !n.themeStretch && 'xl',
            children: [
              (0, z.jsx)(h.A, {
                heading: 'Exam',
                links: [{ name: 'Exam', href: c.f.dashboard.exams }, { name: 'Exam Details' }],
                action: '',
                sx: { mb: { xs: 3, md: 5 } },
              }),
              (0, z.jsxs)(r.A, {
                children: [
                  (0, z.jsxs)(a.A, {
                    sx: {
                      marginBottom: '1rem',
                      padding: 4,
                      display: 'flex',
                      justifyContent: 'space-between',
                    },
                    children: [
                      (0, z.jsxs)(r.A, {
                        children: [
                          (0, z.jsxs)(d.A, {
                            variant: 'h5',
                            fontWeight: 700,
                            children: ['Title: ', null === v || void 0 === v ? void 0 : v.title],
                          }),
                          (0, z.jsx)(d.A, {
                            variant: 'subtitle2',
                            fontWeight: 400,
                            children: null === v || void 0 === v ? void 0 : v.description,
                          }),
                        ],
                      }),
                      (0, z.jsxs)(r.A, {
                        children: [
                          (0, z.jsxs)(d.A, {
                            variant: 'subtitle1',
                            fontWeight: 600,
                            display: 'flex',
                            children: [
                              'Course:',
                              (0, z.jsx)(d.A, {
                                variant: 'subtitle1',
                                fontWeight: 400,
                                pl: '5px',
                                children:
                                  null === v ||
                                  void 0 === v ||
                                  null === (e = v.course) ||
                                  void 0 === e
                                    ? void 0
                                    : e.title,
                              }),
                            ],
                          }),
                          (0, z.jsxs)(d.A, {
                            variant: 'subtitle1',
                            fontWeight: 600,
                            display: 'flex',
                            children: [
                              'Exam Type:',
                              (0, z.jsx)(d.A, {
                                variant: 'subtitle1',
                                fontWeight: 400,
                                pl: '5px',
                                children: null === v || void 0 === v ? void 0 : v.exam_type,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, z.jsx)(re, {}),
                ],
              }),
            ],
          })
        );
      }
    },
  },
]);
//# sourceMappingURL=5690.6fb6137f.chunk.js.map
