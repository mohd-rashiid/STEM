'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [3058],
  {
    73058: (e, l, t) => {
      t.r(l), t.d(l, { default: () => le });
      var i = t(65043),
        o = t(19252),
        n = t(30743),
        a = t(29070),
        r = t(84575),
        s = t(79456),
        d = t(12110),
        c = t(71806),
        u = t(74600),
        h = t(49633),
        x = t(73460),
        v = t(79650),
        p = t(29013),
        f = t(90310),
        g = t(40360),
        j = t(68738),
        m = t(39652),
        b = t(8555),
        A = t(97334),
        C = t(22590),
        w = t(69805),
        S = t(78738),
        y = t(16236),
        k = t(77804),
        E = t(69600),
        P = t(83858),
        R = t(7805),
        B = t(8611),
        _ = t(67784),
        I = t(51787),
        F = t(94814),
        T = t(70579);
      function D(e) {
        let { onSearch: l, onChangeType: t } = e;
        const i = [
          { label: 'All', value: '' },
          { label: 'Exam', value: 'exam' },
          { label: 'Course', value: 'course' },
          { label: 'Other', value: 'other' },
        ];
        return (0, T.jsxs)(u.A, {
          spacing: 2,
          direction: 'row',
          p: 2,
          children: [
            (0, T.jsx)(_.A, {
              size: 'small',
              onChange: (e) => l(e.target.value),
              placeholder: 'Search by title',
              sx: { width: '50%' },
              InputProps: {
                startAdornment: (0, T.jsx)(I.A, {
                  position: 'start',
                  children: (0, T.jsx)(k.A, {
                    icon: 'eva:search-fill',
                    sx: { color: 'text.disabled' },
                  }),
                }),
              },
            }),
            (0, T.jsx)(_.A, {
              id: 'outlined-select-verified',
              select: !0,
              label: 'Type',
              size: 'small',
              name: 'type',
              onChange: (e) => t(e.target.value),
              sx: { width: '35%' },
              children:
                null === i || void 0 === i
                  ? void 0
                  : i.map((e) => (0, T.jsx)(F.A, { value: e.value, children: e.label }, e.value)),
            }),
            (0, T.jsx)(h.A, {
              onClick: () => {
                window.location.reload();
              },
              variant: 'outlined',
              startIcon: (0, T.jsx)(B.A, { sx: { color: '#B76E00' } }),
              sx: { width: '15%' },
              children: 'Refresh',
            }),
          ],
        });
      }
      var O = t(38246),
        U = t(94496),
        L = t(13300);
      function M(e) {
        var l, t;
        let { row: o, selected: n } = e;
        const r = (0, a.Mp)(),
          { title: s, total_count: d, success_count: c, status: u, type: h, download_url: x } = o,
          v = (e) => {
            switch (e) {
              case 'exam':
                return {
                  color: 'secondary',
                  bg:
                    'dark' === (null === r || void 0 === r ? void 0 : r.themeMode)
                      ? '#493669'
                      : '#C7A5FF',
                };
              case 'course':
                return {
                  color: 'info',
                  bg:
                    'dark' === (null === r || void 0 === r ? void 0 : r.themeMode)
                      ? '#5f88a3'
                      : '#9CD7FF',
                };
              default:
                return {
                  color: 'default',
                  bg:
                    'dark' === (null === r || void 0 === r ? void 0 : r.themeMode)
                      ? '#ffffff'
                      : '#EBEBEB',
                };
            }
          },
          [p, f] = (0, i.useState)(!1);
        return (0, T.jsxs)(j.A, {
          hover: !0,
          selected: n,
          children: [
            (0, T.jsx)(m.A, {
              children: (0, T.jsx)(U.A, {
                variant: 'body2',
                sx: { fontWeight: 'bold', textTransform: 'capitalize' },
                children: s,
              }),
            }),
            (0, T.jsx)(m.A, {
              children: (0, T.jsx)(L.A, {
                variant: 'soft',
                color: null === (l = v(h)) || void 0 === l ? void 0 : l.color,
                sx: {
                  borderRadius: '50px',
                  px: '20px',
                  backgroundColor: null === (t = v(h)) || void 0 === t ? void 0 : t.bg,
                  height: 22,
                },
                children: h,
              }),
            }),
            (0, T.jsx)(m.A, {
              children: (0, T.jsx)(U.A, { pl: 5, variant: 'subtitle2', children: `${c}/${d}` }),
            }),
            (0, T.jsx)(m.A, {
              children: (0, T.jsx)(L.A, {
                variant: 'soft',
                color:
                  ((e) => {
                    switch (e) {
                      case 'SUCCESS':
                        return 'success';
                      case 'PROCESSING':
                        return 'info';
                      case 'ERRORED':
                        return 'error';
                      default:
                        return 'default';
                    }
                  })(u) || 'default',
                sx: { borderRadius: '6px', px: 1 },
                children: null === u || void 0 === u ? void 0 : u.toLowerCase(),
              }),
            }),
            (0, T.jsx)(m.A, {
              children: (0, T.jsx)(O.A, {
                disabled: 'SUCCESS' !== u,
                variant: 'outlined',
                onClick: async () => {
                  f(!0);
                  try {
                    const e = await fetch(x);
                    if (!e.ok) throw new Error('Failed to download file');
                    const l = await e.blob(),
                      t = document.createElement('a');
                    (t.href = window.URL.createObjectURL(l)),
                      (t.download = `${s}.zip`),
                      t.click(),
                      window.URL.revokeObjectURL(t.href);
                  } catch (e) {
                    console.error('Error during download:', e),
                      alert('Failed to download the file.');
                  } finally {
                    f(!1);
                  }
                },
                loading: p,
                children: 'Download',
              }),
            }),
          ],
        });
      }
      var q = t(80899),
        z = t(24858),
        W = t(33155),
        N = t(18403),
        $ = t(26240),
        V = t(30344),
        G = t(41132),
        K = t(19778),
        X = t(83462),
        Y = t(4219),
        H = t(35316),
        J = t(96446),
        Q = t(77105);
      function Z(e) {
        let { open: l, setOpen: o } = e;
        const n = (0, a.Mp)(),
          r = (0, $.A)(),
          d = (0, V.A)(r.breakpoints.down('md')),
          c = (0, s.wA)(),
          x = t(11238),
          [v, p] = (0, i.useState)(),
          [f, g] = (0, i.useState)(''),
          { loading: j } = (0, s.d4)((e) => ({ loading: e.bulkCertificate.loading })),
          m = q
            .Ik()
            .shape({
              title: q.Yj().required('Title is required'),
              type: q.Yj().required('Type is required'),
            }),
          b = (0, i.useMemo)(() => ({ title: '', type: '' }), []),
          A = (0, z.mN)({ resolver: (0, N.t)(m), defaultValues: b }),
          {
            reset: C,
            handleSubmit: w,
            formState: { isSubmitting: y },
          } = A,
          E = () => {
            o(!1), C(), g(''), p([]);
          },
          P = w(async (e) => {
            const l =
                null === v || void 0 === v
                  ? void 0
                  : v.map((e) => {
                      var l;
                      return {
                        name: null === e || void 0 === e ? void 0 : e.Name,
                        title: null === e || void 0 === e ? void 0 : e.Title,
                        phone:
                          null === e || void 0 === e || null === (l = e.Phone) || void 0 === l
                            ? void 0
                            : l.toString(),
                        email: null === e || void 0 === e ? void 0 : e.Email,
                        is_email_required:
                          'yes' === (null === e || void 0 === e ? void 0 : e.IsEmailRequired),
                      };
                    }),
              t = {
                state: {
                  title: null === e || void 0 === e ? void 0 : e.title,
                  type: null === e || void 0 === e ? void 0 : e.type,
                  student_list: l,
                },
                handleClose: E,
                dispatch: c,
              };
            c((0, S.BU)(t));
          }),
          R = [
            { label: 'Select...', value: '' },
            { label: 'Exam', value: 'exam' },
            { label: 'Course', value: 'course' },
            { label: 'Other', value: 'other' },
          ],
          { getRootProps: B, getInputProps: _ } = (0, W.VB)({
            multiple: !1,
            onDrop: (e) => {
              if (e && e.length > 0) {
                const l = e[0],
                  t = new FileReader();
                (t.onload = (e) => {
                  const l = e.target.result,
                    t = x.read(l, { type: 'array' }),
                    i = t.SheetNames[0],
                    o = t.Sheets[i],
                    n = x.utils.sheet_to_json(o);
                  p(n), g('File uploaded successfully!');
                }),
                  t.readAsArrayBuffer(l);
              }
            },
          });
        return (0, T.jsx)('div', {
          children: (0, T.jsxs)(X.A, {
            fullScreen: d,
            open: l,
            onClose: E,
            fullWidth: !0,
            maxWidth: 'xs',
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, T.jsx)(Y.A, {
                id: 'responsive-dialog-title',
                children: 'Create Bulk Certificates',
              }),
              (0, T.jsx)(H.A, {
                children: (0, T.jsx)(Q.Ay, {
                  methods: A,
                  onSubmit: P,
                  children: (0, T.jsxs)(u.A, {
                    spacing: 3,
                    mt: 1,
                    children: [
                      (0, T.jsx)(Q.o3, { name: 'title', label: 'Title', required: !0 }),
                      (0, T.jsx)(Q.tX, {
                        native: !0,
                        name: 'type',
                        label: 'Type',
                        InputLabelProps: { shrink: !0 },
                        required: !0,
                        children:
                          null === R || void 0 === R
                            ? void 0
                            : R.map((e) =>
                                (0, T.jsx)('option', { value: e.value, children: e.label }, e.value)
                              ),
                      }),
                      (0, T.jsxs)(J.A, {
                        children: [
                          (0, T.jsxs)(u.A, {
                            direction: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            children: [
                              (0, T.jsxs)('div', {
                                ...B(),
                                children: [
                                  (0, T.jsx)('input', { ..._() }),
                                  (0, T.jsx)(h.A, {
                                    variant: 'outlined',
                                    startIcon: (0, T.jsx)(k.A, {
                                      icon: 'ph:grid-four-thin',
                                      sx: { color: '#B76E00' },
                                    }),
                                    children: 'Upload Excel',
                                  }),
                                ],
                              }),
                              (0, T.jsxs)(U.A, {
                                ml: 1,
                                component: 'a',
                                href: '/assets/Excel/bulk _certificate_download_sample_file.xlsx',
                                download: 'Bulk Certificate Download Sample File.xlsx',
                                variant: 'body2',
                                display: 'flex',
                                alignItems: 'center',
                                color:
                                  'dark' === (null === n || void 0 === n ? void 0 : n.themeMode)
                                    ? '#7b9ce6'
                                    : 'unset',
                                children: [
                                  (0, T.jsx)(G.A, { fontSize: 'small' }),
                                  'download sample',
                                ],
                              }),
                            ],
                          }),
                          f &&
                            (0, T.jsxs)(U.A, {
                              variant: 'body2',
                              color: '#22C55E',
                              display: 'flex',
                              alignItems: 'center',
                              pt: 0.7,
                              children: [
                                (0, T.jsx)(K.A, {
                                  fontSize: 'small',
                                  color: 'success',
                                  sx: { mr: 0.5 },
                                }),
                                f,
                              ],
                            }),
                        ],
                      }),
                      (0, T.jsxs)(u.A, {
                        direction: 'row',
                        justifyContent: 'end',
                        spacing: 1,
                        my: 2,
                        children: [
                          (0, T.jsx)(O.A, {
                            sx: { backgroundColor: '#418E8C', color: 'white' },
                            type: 'submit',
                            variant: 'contained',
                            color: 'info',
                            loading: y || j,
                            autoFocus: !0,
                            children: 'Create',
                          }),
                          (0, T.jsx)(h.A, { autoFocus: !0, onClick: E, children: 'Cancel' }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
        });
      }
      function ee() {
        const e = (0, s.wA)(),
          l = (0, r.u)(),
          t = (0, R.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          { bulkCertificates: o, loading: n } = (0, s.d4)((e) => ({
            loading: e.bulkCertificate.loading,
            bulkCertificates: e.bulkCertificate.bulkCertificates,
          })),
          a = 'bulk-certificate',
          B = sessionStorage.getItem(`rowsPerPage_${a}`),
          _ = null === o || void 0 === o ? void 0 : o.total,
          I = null === o || void 0 === o ? void 0 : o.bulkCertificatesCounts,
          [F, O] = (0, i.useState)([]),
          [U, L] = (0, i.useState)(''),
          [q, z] = (0, i.useState)(''),
          [W, N] = (0, i.useState)(''),
          [$, V] = (0, i.useState)(!1),
          { isCreateAllowed: G } = (0, w.J)('BULK_CERTIFICATE');
        (0, i.useEffect)(() => {
          const l = {
            page: t.page + 1,
            search: U || '',
            limit: B || t.rowsPerPage,
            type: q,
            status: W,
            dispatch: e,
          };
          e((0, S.UE)(l));
        }, [e, t.page, t.rowsPerPage, B, U, q, W]),
          (0, i.useEffect)(() => {
            o &&
              null !== o &&
              void 0 !== o &&
              o.bulkcertificates &&
              O(null === o || void 0 === o ? void 0 : o.bulkcertificates);
          }, [o]);
        const K = !(null !== F && void 0 !== F && F.length),
          X = [
            {
              value: '',
              label: 'All',
              color: 'default',
              count: (null === I || void 0 === I ? void 0 : I.AllBulkCertificateCount) || 0,
            },
            {
              value: 'PROCESSING',
              label: 'Processing',
              color: 'info',
              count: (null === I || void 0 === I ? void 0 : I.processingBulkCertificateCount) || 0,
            },
            {
              value: 'SUCCESS',
              label: 'Success',
              color: 'success',
              count: (null === I || void 0 === I ? void 0 : I.successBulkCertificateCount) || 0,
            },
            {
              value: 'ERRORED',
              label: 'Errored',
              color: 'error',
              count: (null === I || void 0 === I ? void 0 : I.erroredBulkCertificateCount) || 0,
            },
          ];
        return (0, T.jsxs)(T.Fragment, {
          children: [
            (0, T.jsx)(Z, { open: $, setOpen: V }),
            (0, T.jsx)(P.A, {
              heading: 'Bulk Certificate',
              links: [
                { name: 'Dashboard', href: C.f.dashboard.root },
                { name: 'Bulk Certificate' },
              ],
              action: (0, T.jsx)(u.A, {
                spacing: 2,
                flexDirection: 'row',
                alignItems: 'center',
                children:
                  G &&
                  (0, T.jsx)(h.A, {
                    onClick: () => {
                      V(!0);
                    },
                    variant: 'contained',
                    startIcon: (0, T.jsx)(k.A, { icon: 'mingcute:add-line' }),
                    children: 'Create Bulk Certificate',
                  }),
              }),
              sx: { mb: { xs: 3, md: 5 } },
            }),
            (0, T.jsxs)(d.A, {
              children: [
                (0, T.jsx)(u.A, {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  children: (0, T.jsx)(p.A, {
                    value: W,
                    onChange: (e, l) => {
                      N(l), t.setPage(0);
                    },
                    sx: {
                      px: 2.5,
                      boxShadow: `inset 0 -2px 0 0 ${(0, f.X4)(l.palette.grey[500], 0.08)}`,
                    },
                    children:
                      null === X || void 0 === X
                        ? void 0
                        : X.map((e) =>
                            (0, T.jsx)(
                              g.A,
                              {
                                value: e.value,
                                label: e.label,
                                iconPosition: 'end',
                                icon: (0, T.jsx)(y.A, {
                                  variant: 'all' === e.value || e.value === W ? 'filled' : 'soft',
                                  color: e.color,
                                  children: e.count,
                                }),
                              },
                              e.value
                            )
                          ),
                  }),
                }),
                (0, T.jsx)(D, {
                  onSearch: (e) => {
                    L(e), t.setPage(0);
                  },
                  onChangeType: (e) => {
                    z(e), t.setPage(0);
                  },
                }),
                (0, T.jsx)(v.A, {
                  sx: { position: 'relative', overflow: 'unset' },
                  children: (0, T.jsx)(E.A, {
                    children: (0, T.jsxs)(c.A, {
                      size: t.dense ? 'small' : 'medium',
                      sx: { minWidth: 800 },
                      children: [
                        (0, T.jsx)(R.er, {
                          order: t.order,
                          orderBy: t.orderBy,
                          headLabel: [
                            { id: 'title', label: 'Title' },
                            { id: 'type', label: 'Type' },
                            { id: 'generated_count', label: 'Generated Count' },
                            { id: 'status', label: 'Status' },
                            { id: 'action', label: 'Action' },
                          ],
                          numSelected: t.selected.length,
                          onSort: t.onSort,
                        }),
                        n
                          ? (0, T.jsx)(x.A, {
                              children: (0, T.jsx)(j.A, {
                                children: (0, T.jsx)(m.A, {
                                  align: 'center',
                                  colSpan: 12,
                                  sx: { py: 3 },
                                  children: (0, T.jsx)(b.A, {
                                    sx: { textAlign: 'center' },
                                    children: (0, T.jsx)(A.A, { color: 'warning' }),
                                  }),
                                }),
                              }),
                            })
                          : (0, T.jsx)(x.A, {
                              children: F.map((e) =>
                                (0, T.jsx)(
                                  M,
                                  { row: e, selected: t.selected.includes(e._id) },
                                  e._id
                                )
                              ),
                            }),
                        (0, T.jsx)(R.Sm, { notFound: K }),
                      ],
                    }),
                  }),
                }),
                (0, T.jsx)(R.We, {
                  count: _ || 0,
                  page: t.page,
                  rowsPerPage: t.rowsPerPage,
                  onPageChange: t.onChangePage,
                  onRowsPerPageChange: t.onChangeRowsPerPage,
                  dense: t.dense,
                  onChangeDense: t.onChangeDense,
                  identifier: a,
                }),
              ],
            }),
          ],
        });
      }
      const le = function () {
        const e = (0, a.Mp)();
        return (0, T.jsxs)(T.Fragment, {
          children: [
            (0, T.jsx)(n.t, { title: 'Bulk Certificate' }),
            (0, T.jsx)(o.A, { maxWidth: !e.themeStretch && 'xl', children: (0, T.jsx)(ee, {}) }),
          ],
        });
      };
    },
    8611: (e, l, t) => {
      var i = t(24994);
      l.A = void 0;
      var o = i(t(40039)),
        n = t(70579);
      l.A = (0, o.default)(
        (0, n.jsx)('path', {
          d: 'M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8',
        }),
        'Replay'
      );
    },
  },
]);
//# sourceMappingURL=3058.f58d3d6c.chunk.js.map
