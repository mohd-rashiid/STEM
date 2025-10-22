'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [8570],
  {
    8570: (e, l, i) => {
      i.r(l), i.d(l, { default: () => ge });
      var o = i(79456),
        s = i(65043),
        t = i(12110),
        n = i(71806),
        a = i(74600),
        r = i(49633),
        d = i(77739),
        c = i(19252),
        u = i(73460),
        v = i(73456),
        h = i(71716),
        x = i(26240),
        p = i(90310),
        g = i(79650),
        m = i(36631),
        b = i(67132),
        j = i(22590),
        A = i(59229),
        f = i(16236),
        w = i(53536),
        C = i(62378),
        S = i(73216),
        y = i(88446),
        _ = i(29013),
        P = i(40360),
        k = i(68738),
        D = i(39652),
        I = i(8555),
        R = i(97334),
        L = i(69805),
        M = i(30743),
        F = i(1427),
        z = i(75618),
        E = i(77804),
        B = i(69600),
        U = i(94857),
        O = i(70074),
        q = i(29070),
        T = i(83858),
        W = i(7805),
        $ = i(94496),
        N = i(19042),
        V = i(70579);
      function Y(e) {
        let {
          row: l,
          selected: i,
          onSelectRow: t,
          handleEditClick: n,
          index: r,
          page: c,
          rowsPerPage: u,
          sort: v,
          setSort: x,
          isDetailsReadAllowed: p,
          isDeleteAllowed: g,
          isUpdateAllowed: m,
        } = e;
        const {
            title: b,
            _id: A,
            is_active: w,
            price: C,
            offer_price: y,
            course_type: _,
            base_price: P,
            is_academy_course: I,
            lab_model: R,
          } = l,
          L = (0, o.wA)(),
          M = (0, S.Zp)(),
          [z, B] = (0, s.useState)(w);
        return (0, V.jsxs)(k.A, {
          hover: !0,
          selected: i,
          children: [
            (0, V.jsx)(D.A, {
              children: (0, V.jsx)($.A, {
                sx: { textTransform: 'capitalize', marginLeft: '5px' },
                variant: 'caption',
                children: (c - 1) * u + r + 1,
              }),
            }),
            (0, V.jsx)(D.A, { children: b }),
            ('academy_course' === v || 'all' === v) &&
              (0, V.jsxs)(V.Fragment, {
                children: [
                  (0, V.jsx)(D.A, { children: P ? `\u20b9${P}` : '---' }),
                  (0, V.jsx)(D.A, {
                    children: (0, V.jsx)(a.A, {
                      direction: 'row',
                      alignItems: 'center',
                      spacing: 1,
                      children:
                        'FREE' === _ && I
                          ? (0, V.jsxs)(V.Fragment, {
                              children: [
                                (0, V.jsx)($.A, {
                                  variant: 'caption',
                                  sx: { color: 'text.secondary', textDecoration: 'line-through' },
                                  children: C ? `\u20b9${C}` : '---',
                                }),
                                (0, V.jsx)(f.A, { color: 'success', children: 'Free' }),
                              ],
                            })
                          : (0, V.jsxs)(V.Fragment, {
                              children: [
                                y > 0 &&
                                  (0, V.jsx)($.A, {
                                    variant: 'caption',
                                    sx: { color: 'text.secondary', textDecoration: 'line-through' },
                                    children: C ? `\u20b9${C}` : '---',
                                  }),
                                (0, V.jsx)($.A, {
                                  variant: 'caption',
                                  sx: { fontWeight: 'bold' },
                                  children: y ? `\u20b9${y}` : '---',
                                }),
                              ],
                            }),
                    }),
                  }),
                ],
              }),
            (0, V.jsx)(D.A, {
              align: 'left',
              children: (0, V.jsxs)(a.A, {
                sx: { alignItems: 'flex-start' },
                spacing: 0.5,
                children: [
                  (0, V.jsx)(f.A, {
                    color: I ? 'info' : 'default',
                    sx: { borderRadius: '6px', padding: '4px 8px', width: 'fit-content' },
                    children: I ? 'Academy' : 'Lab Model',
                  }),
                  !I &&
                    (0, V.jsx)($.A, {
                      variant: 'caption',
                      sx: { fontSize: '12px', fontWeight: 400, mt: 0.5 },
                      children: null === R || void 0 === R ? void 0 : R.title,
                    }),
                ],
              }),
            }),
            (0, V.jsx)(D.A, {
              align: 'right',
              children: (0, V.jsx)(d.A, {
                title: m ? '' : "You don't have permission",
                children: (0, V.jsxs)(a.A, {
                  flexDirection: 'column',
                  alignItems: 'start',
                  justifyContent: 'flex-start',
                  children: [
                    (0, V.jsx)(N.A, {
                      disabled: !m,
                      checked: z,
                      onChange: () => {
                        const e = !z;
                        B(e);
                        const i = {
                          state: {
                            title: null === l || void 0 === l ? void 0 : l.title,
                            is_active: e,
                          },
                          CourseId: A,
                          dispatch: L,
                        };
                        L((0, F.tS)(i));
                      },
                    }),
                    (0, V.jsx)($.A, {
                      sx: { width: '55px', textAlign: 'center' },
                      variant: 'caption',
                      children: z ? 'Published' : 'Draft',
                    }),
                  ],
                }),
              }),
            }),
            (0, V.jsxs)(D.A, {
              align: 'left',
              sx: { px: 1 },
              children: [
                (0, V.jsx)(d.A, {
                  title: m ? 'Edit Category' : "You don't have permission",
                  children: (0, V.jsx)('span', {
                    children: (0, V.jsx)(h.A, {
                      disabled: !m,
                      onClick: () => n(l),
                      sx: { color: 'gray', ml: 1 },
                      children: (0, V.jsx)(E.A, { icon: 'solar:pen-bold' }),
                    }),
                  }),
                }),
                (0, V.jsx)(d.A, {
                  title: p ? 'View Details' : "You don't have permission",
                  children: (0, V.jsx)('span', {
                    children: (0, V.jsx)(h.A, {
                      disabled: !p,
                      onClick: () => {
                        return (e = A), void M(j.f.dashboard.course_view(e));
                        var e;
                      },
                      sx: { color: 'gray' },
                      children: (0, V.jsx)(E.A, { icon: 'solar:eye-bold' }),
                    }),
                  }),
                }),
              ],
            }),
          ],
        });
      }
      var G = i(80899),
        H = i(24858),
        Z = i(18403),
        J = i(38246),
        K = i(30344),
        X = i(45376),
        Q = i(96446),
        ee = i(67784),
        le = i(83462),
        ie = i(4219),
        oe = i(35316),
        se = i(13877),
        te = i(73329),
        ne = i(77105),
        ae = i(94304);
      function re(e) {
        let { open: l, setOpen: i, isUpdate: t, setOpenSchoolId: n } = e;
        const r = (0, x.A)(),
          d = (0, K.A)(r.breakpoints.down('md')),
          { role: c } = (0, se.B)(),
          { labModelList: u } = (0, o.d4)((e) => ({ labModelList: e.labModel.labModel })),
          v = !(null === t || void 0 === t || !t._id);
        console.log(c);
        const h = () => {
            i(!1), n({});
          },
          p = (0, o.wA)(),
          g = (0, s.useMemo)(() => {
            var e, l;
            return {
              label:
                null === t || void 0 === t || null === (e = t.lab_model) || void 0 === e
                  ? void 0
                  : e.title,
              value:
                null === t || void 0 === t || null === (l = t.lab_model) || void 0 === l
                  ? void 0
                  : l._id,
            };
          }, [t]),
          [m, b] = (0, s.useState)([]),
          [j, A] = (0, s.useState)(''),
          [f, w] = (0, s.useState)(g || {}),
          { loading: C } = (0, o.d4)((e) => ({
            loading: e.Course.loading,
            error: e.country.error,
            stateList: e.address.state,
          })),
          S = G.Ik().shape({
            title: G.Yj(),
            description: G.Yj(),
            base_price: G.ai()
              .required('Base Price is required')
              .test(
                'is-less-than-or-equal-to-price',
                'Base Price must be less than or equal to Price',
                (e, l) => {
                  const { price: i } = l.parent;
                  return e <= i;
                }
              ),
            price: G.ai()
              .required('Price is required')
              .test(
                'is-greater-than-or-equal-to-base-price',
                'Price must be greater than or equal to Base Price',
                (e, l) => {
                  const { base_price: i } = l.parent;
                  return e >= i;
                }
              ),
            offer_price: G.ai()
              .required('Offer Price is required')
              .test(
                'is-between-base-price-and-price',
                'Offer Price must be between Base Price and Price',
                (e, l) => {
                  const { base_price: i, price: o } = l.parent;
                  return e >= i && e <= o;
                }
              ),
          }),
          y = (0, s.useMemo)(() => {
            var e;
            return null !== t && void 0 !== t && t._id
              ? {
                  title: (null === t || void 0 === t ? void 0 : t.title) || '',
                  description: (null === t || void 0 === t ? void 0 : t.description) || '',
                  class:
                    null === t || void 0 === t || null === (e = t.class) || void 0 === e
                      ? void 0
                      : e._id,
                  base_price: null === t || void 0 === t ? void 0 : t.base_price,
                  price: null === t || void 0 === t ? void 0 : t.price,
                  offer_price: null === t || void 0 === t ? void 0 : t.offer_price,
                }
              : { title: '', description: '', class: '' };
          }, [t]);
        (0, s.useEffect)(() => {
          null !== t && void 0 !== t && t._id && b(null === t || void 0 === t ? void 0 : t.images);
        }, [p, t]);
        const _ = (0, H.mN)({ resolver: (0, Z.t)(S), defaultValues: y }),
          {
            reset: P,
            handleSubmit: k,
            formState: { isSubmitting: D, errors: I },
          } = _;
        console.log(I);
        const R = () => {
          P(y);
        };
        (0, s.useEffect)(() => {
          var e, l;
          w({
            label:
              null === t || void 0 === t || null === (e = t.lab_model) || void 0 === e
                ? void 0
                : e.title,
            value:
              null === t || void 0 === t || null === (l = t.lab_model) || void 0 === l
                ? void 0
                : l._id,
          });
        }, [t]);
        const L = k(async (e) => {
            const l = {
                state: {
                  ...e,
                  images: m,
                  lab_model: null === f || void 0 === f ? void 0 : f.value,
                },
                dispatch: p,
                handleClose: h,
                handleClear: R,
              },
              i = {
                state: {
                  ...e,
                  images: m,
                  lab_model: null === f || void 0 === f ? void 0 : f.value,
                },
                CourseId: null === t || void 0 === t ? void 0 : t._id,
                dispatch: p,
                handleClose: h,
                handleClear: R,
              };
            null !== t && void 0 !== t && t._id ? p((0, F.tS)(i)) : p((0, F.C_)(l));
          }),
          M = [
            ...((null === u || void 0 === u ? void 0 : u.labModels) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          z = (e) => {
            A(e.target.value);
          };
        (0, s.useEffect)(() => {
          const e = { page: 1, search: j, dispatch: p, limit: 10, school: '' };
          p((0, te.mf)(e));
        }, [p, j]);
        const E = (0, V.jsxs)(a.A, {
          spacing: 3,
          sx: { p: 1, px: 0 },
          children: [
            (0, V.jsx)(a.A, {
              spacing: 1.5,
              children: (0, V.jsx)(ne.o3, {
                name: 'title',
                required: !0,
                label: 'Title',
                type: 'text',
                placeholder: 'Title',
              }),
            }),
            (0, V.jsx)(a.A, {
              lg: 3,
              children: (0, V.jsx)(X.A, {
                id: 'support-material-select-demo',
                options: M,
                autoHighlight: !0,
                size: 'small',
                className: 'small-select',
                getOptionLabel: (e) => e.label,
                onChange: (e, l) => {
                  w(l || '');
                },
                renderOption: (e, l) =>
                  (0, V.jsx)(Q.A, {
                    component: 'li',
                    sx: { '& > img': { mr: 2, flexShrink: 0 } },
                    ...e,
                    children: null === l || void 0 === l ? void 0 : l.label,
                  }),
                isOptionEqualToValue: (e, l) => e.value === l.value,
                defaultValue:
                  null !== f && void 0 !== f && f.value ? f : { label: 'select lab...', value: '' },
                renderInput: (e) =>
                  (0, V.jsx)(ee.A, {
                    ...e,
                    label: 'Lab Model',
                    name: 'lab_model',
                    onChange: z,
                    inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                  }),
              }),
            }),
            (0, V.jsxs)(a.A, {
              direction: { xs: 'row' },
              spacing: 2,
              sx: { width: 1, mt: 2, mb: 2 },
              children: [
                (0, V.jsx)(ne.o3, {
                  size: 'small',
                  name: 'base_price',
                  type: 'Number',
                  label: 'Country Partner Base Price',
                  InputLabelProps: { shrink: !0 },
                  sx: { width: '33%' },
                }),
                (0, V.jsx)(ne.o3, {
                  size: 'small',
                  name: 'price',
                  label: 'MRP for User',
                  type: 'Number',
                  InputLabelProps: { shrink: !0 },
                  sx: { width: '33%' },
                }),
                (0, V.jsx)(ne.o3, {
                  size: 'small',
                  name: 'offer_price',
                  label: 'Offer Price for User',
                  type: 'Number',
                  InputLabelProps: { shrink: !0 },
                  sx: { width: '33%' },
                }),
              ],
            }),
            (0, V.jsx)(a.A, {
              spacing: 1.5,
              children: (0, V.jsx)(ne.o3, {
                name: 'description',
                type: 'text',
                placeholder: 'Description',
                label: 'Description',
                multiline: !0,
                rows: 4,
              }),
            }),
            (0, V.jsx)(a.A, {
              spacing: 1.5,
              children: (0, V.jsx)(ae.D, {
                uploadUrl: 'stemxpert',
                setImagesPreview: b,
                imagesPreview: m,
                title: 'Upload Image',
                isMultiple: !0,
                imageSize: 4,
                onChangeUpdate: (e, l, i) => {
                  if ('remove' === l) {
                    const l =
                      null === m || void 0 === m
                        ? void 0
                        : m.filter(
                            (l) => (null === l || void 0 === l ? void 0 : l.public_id) !== e
                          );
                    if (e) {
                      const e = {
                        state: { ...t, images: l },
                        CourseId: null === t || void 0 === t ? void 0 : t._id,
                        dispatch: p,
                      };
                      p((0, F.tS)(e));
                    }
                  }
                },
                isUpdate: v,
              }),
            }),
            (0, V.jsx)(a.A, {
              sx: { marginBottom: '1rem', alignItems: 'center' },
              children: (0, V.jsx)(J.A, {
                type: 'submit',
                variant: 'contained',
                size: 'medium',
                loading: D || C,
                sx: { color: 'white', marginLeft: 'auto' },
                color: 'warning',
                children: 'Submit Form',
              }),
            }),
          ],
        });
        return (0, V.jsx)('div', {
          children: (0, V.jsxs)(le.A, {
            fullScreen: d,
            open: l,
            onClose: h,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, V.jsx)(ie.A, {
                id: 'responsive-dialog-title',
                children: null !== t && void 0 !== t && t._id ? 'Update Course' : 'Create Course',
              }),
              (0, V.jsx)(oe.A, {
                sx: { minWidth: '450px' },
                children: (0, V.jsx)(ne.Ay, { methods: _, onSubmit: L, children: E }),
              }),
            ],
          }),
        });
      }
      var de = i(51787),
        ce = i(74605);
      function ue(e) {
        let {
          filters: l,
          onFilters: i,
          isSearchAvailable: t,
          setSelectedLabModel: n,
          setSelectedClass: r,
          dateFilter: d,
          setPage: c,
          setSort: u,
        } = e;
        const v = (0, o.wA)(),
          { labModelList: h } = (0, o.d4)((e) => ({ labModelList: e.labModel.labModel })),
          { role: x } = (0, se.B)(),
          [p, g] = (0, s.useState)(''),
          [m, b] = (0, s.useState)(),
          j = (0, s.useCallback)(
            (e) => {
              i('name', e.target.value);
            },
            [i]
          ),
          A = [
            { label: 'All', value: '' },
            ...((null === h || void 0 === h ? void 0 : h.labModels) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          f = (e) => {
            g(e.target.value);
          };
        (0, s.useEffect)(() => {
          const e = { page: 1, search: p, dispatch: v, limit: 10, school: '' };
          v((0, te.mf)(e));
        }, [v, p]);
        return (0, V.jsxs)(a.A, {
          spacing: 2,
          direction: { xs: 'column', md: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          sx: { p: 2.5 },
          children: [
            t &&
              (0, V.jsx)(ee.A, {
                fullWidth: !0,
                onChange: j,
                placeholder: 'Search a Course',
                size: 'small',
                InputProps: {
                  startAdornment: (0, V.jsx)(de.A, {
                    position: 'start',
                    children: (0, V.jsx)(E.A, {
                      icon: 'eva:search-fill',
                      sx: { color: 'text.disabled' },
                    }),
                  }),
                },
                sx: { maxWidth: 250, height: 40 },
              }),
            (0, V.jsxs)(a.A, {
              direction: 'row',
              alignItems: 'center',
              spacing: 2,
              children: [
                'super_admin' === x ||
                  ('member' === x &&
                    (0, V.jsx)(X.A, {
                      id: 'lab-model-select',
                      sx: { width: 200, height: 40 },
                      options: A,
                      autoHighlight: !0,
                      size: 'small',
                      getOptionLabel: (e) => e.label,
                      onChange: (e, l) => {
                        n(l || '');
                      },
                      renderOption: (e, l) =>
                        (0, V.jsx)(Q.A, { component: 'li', ...e, children: l.label }),
                      renderInput: (e) =>
                        (0, V.jsx)(ee.A, { ...e, label: 'Lab Model', onChange: f }),
                    })),
                (0, V.jsxs)(a.A, {
                  direction: 'row',
                  alignItems: 'center',
                  spacing: 1,
                  children: [
                    (0, V.jsx)($.A, {
                      variant: 'body2',
                      sx: { fontWeight: 600, fontSize: '12px' },
                      children: 'View All Drafts',
                    }),
                    (0, V.jsx)(ce.A, {
                      control: (0, V.jsx)(N.A, {
                        checked: m,
                        onChange: (e) => {
                          const l = e.target.checked;
                          b(l), u(l ? 'inActive' : ''), c(0);
                        },
                      }),
                      label: '',
                      sx: { color: 'text.primary', m: 0 },
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
      var ve = i(26487),
        he = i(67902);
      function xe(e) {
        let { filters: l, onFilters: i, onResetFilters: o, results: s, ...t } = e;
        const n = (e) => {
          i(e);
        };
        return (0, V.jsxs)(a.A, {
          spacing: 1.5,
          ...t,
          children: [
            (0, V.jsxs)(Q.A, {
              sx: { typography: 'body2' },
              children: [
                (0, V.jsx)('strong', { children: s }),
                (0, V.jsx)(Q.A, {
                  component: 'span',
                  sx: { color: 'text.secondary', ml: 0.25 },
                  children: 'results found',
                }),
              ],
            }),
            (0, V.jsxs)(a.A, {
              flexGrow: 1,
              spacing: 1,
              direction: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              children: [
                null === l || void 0 === l
                  ? void 0
                  : l.map((e, l) => {
                      var i, o, s, t;
                      return (0, V.jsxs)(V.Fragment, {
                        children: [
                          (0, V.jsx)(V.Fragment, {
                            children:
                              'string' === typeof e.value &&
                              (0, V.jsx)(
                                pe,
                                {
                                  label: `${null === e || void 0 === e ? void 0 : e.title}:`,
                                  children: (0, V.jsx)(ve.A, {
                                    size: 'small',
                                    sx: { textTransform: 'capitalize' },
                                    label: null === e || void 0 === e ? void 0 : e.value,
                                    onDelete: () =>
                                      n(null === e || void 0 === e ? void 0 : e.title),
                                  }),
                                },
                                l
                              ),
                          }),
                          'Date' === e.title &&
                            (null === (i = e.value) || void 0 === i ? void 0 : i.from) &&
                            (null === (o = e.value) || void 0 === o ? void 0 : o.to) &&
                            (0, V.jsx)(
                              pe,
                              {
                                label: `${e.title}:`,
                                children: (0, V.jsx)(ve.A, {
                                  size: 'small',
                                  sx: { textTransform: 'capitalize' },
                                  label: (0, he.fT)(
                                    null === (s = e.value) || void 0 === s ? void 0 : s.from,
                                    null === (t = e.value) || void 0 === t ? void 0 : t.to
                                  ),
                                  onDelete: () => n(null === e || void 0 === e ? void 0 : e.title),
                                }),
                              },
                              l
                            ),
                        ],
                      });
                    }),
                (0, V.jsx)(r.A, {
                  color: 'error',
                  onClick: () => o('Reset'),
                  startIcon: (0, V.jsx)(E.A, { icon: 'solar:trash-bin-trash-bold' }),
                  children: 'Clear',
                }),
              ],
            }),
          ],
        });
      }
      function pe(e) {
        let { label: l, children: i, sx: o, ...s } = e;
        return (0, V.jsxs)(a.A, {
          component: I.A,
          variant: 'outlined',
          spacing: 1,
          direction: 'row',
          sx: { p: 1, borderRadius: 1, overflow: 'hidden', borderStyle: 'dashed', ...o },
          ...s,
          children: [
            (0, V.jsx)(Q.A, { component: 'span', sx: { typography: 'subtitle2' }, children: l }),
            (0, V.jsx)(a.A, { spacing: 1, direction: 'row', flexWrap: 'wrap', children: i }),
          ],
        });
      }
      function ge() {
        var e, l, i, $, N, G, H, Z;
        const { enqueueSnackbar: J } = (0, U.dh)(),
          K = (0, o.wA)(),
          X = (0, q.Mp)(),
          Q = (0, b.rd)(),
          ee = (0, W.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          le = (0, A.C)(),
          ie = (0, S.Zp)(),
          {
            isDetailsReadAllowed: oe,
            isCreateAllowed: se,
            isDeleteAllowed: te,
            isUpdateAllowed: ne,
          } = (0, L.J)('COURSE'),
          [ae, de] = (0, s.useState)(''),
          [ce, ve] = (0, s.useState)(''),
          {
            loading: he,
            courseList: pe,
            ExcelData: ge,
          } = (0, o.d4)((e) => ({
            loading: e.Course.loading,
            courseList: e.Course.course,
            ExcelData: e.excel.ExcelData,
          })),
          me = (0, x.A)(),
          be = 'admin-course',
          je = sessionStorage.getItem(`rowsPerPage_${be}`),
          [Ae, fe] = (0, s.useState)(!1),
          [we, Ce] = (0, s.useState)({}),
          [Se, ye] = (0, s.useState)(),
          [_e, Pe] = (0, s.useState)({ from: '', to: '' }),
          [ke, De] = (0, s.useState)('all'),
          [Ie, Re] = (0, s.useState)([]),
          Le = null === pe || void 0 === pe ? void 0 : pe.total,
          Me = [
            { id: '', label: 'No.' },
            { id: 'title', label: 'Title' },
            { id: 'type', label: 'Course Type' },
            { id: 'status', label: 'Status' },
            { id: 'action', label: 'Action' },
          ];
        ('academy_course' !== ke && 'all' !== ke) ||
          (Me.splice(2, 0, { id: 'base_price', label: 'Base Price' }),
          Me.splice(3, 0, { id: 'price', label: 'Price' })),
          (0, s.useEffect)(() => {
            const e = {
              page: ee.page + 1,
              sort: ke,
              date: _e,
              search: Se || '',
              limit: ee.rowsPerPage,
              lab_model: null === ce || void 0 === ce ? void 0 : ce.value,
              classID: null === ae || void 0 === ae ? void 0 : ae.value,
              dispatch: K,
            };
            K((0, F.CC)(e));
          }, [
            K,
            Se,
            ee.page,
            ee.rowsPerPage,
            null === ae || void 0 === ae ? void 0 : ae.value,
            null === ce || void 0 === ce ? void 0 : ce.value,
            _e,
            ke,
          ]),
          (0, s.useEffect)(() => {
            Re(null === pe || void 0 === pe ? void 0 : pe.courses);
          }, [pe]);
        const Fe = [],
          ze =
            (null !== Ie && void 0 !== Ie && Ie.length,
            !(null !== Ie && void 0 !== Ie && Ie.length)),
          Ee = [
            {
              value: 'all',
              label: 'All',
              color: 'success',
              count:
                null === pe || void 0 === pe || null === (e = pe.count) || void 0 === e
                  ? void 0
                  : e.allCount,
            },
            {
              value: 'school_course',
              label: 'Lab Model',
              color: 'warning',
              count:
                null === pe || void 0 === pe || null === (l = pe.count) || void 0 === l
                  ? void 0
                  : l.schoolCourseCount,
            },
            {
              value: 'academy_course',
              label: 'Academy',
              color: 'error',
              count:
                null === pe || void 0 === pe || null === (i = pe.count) || void 0 === i
                  ? void 0
                  : i.academyCourseCount,
            },
          ],
          Be = (0, s.useCallback)(
            (e) => {
              const l = null === Ie || void 0 === Ie ? void 0 : Ie.filter((l) => l.id !== e);
              J('Delete success!'),
                Re(l),
                ee.onUpdatePageDeleteRow(null === Fe || void 0 === Fe ? void 0 : Fe.length);
            },
            [null === Fe || void 0 === Fe ? void 0 : Fe.length, J, ee, Ie]
          ),
          Ue = (0, s.useCallback)(
            (e) => {
              Q.push(j.f.dashboard.invoice.edit(e));
            },
            [Q]
          ),
          Oe = (0, s.useCallback)(
            (e) => {
              Q.push(j.f.dashboard.invoice.details(e));
            },
            [Q]
          ),
          qe = (e) => {
            var l;
            e && Ce(e),
              ie(
                null === j.f || void 0 === j.f || null === (l = j.f.dashboard) || void 0 === l
                  ? void 0
                  : l.course_update(null === e || void 0 === e ? void 0 : e._id)
              );
          },
          Te = (e) => {
            switch (e) {
              case 'Status':
              default:
                break;
              case 'Class':
                de();
                break;
              case 'Lab Model':
                ve();
                break;
              case 'Search':
                ye();
                break;
              case 'Reset':
                de(), ye();
            }
          };
        (0, s.useEffect)(() => {
          const e = {
            module_type: 'course',
            sort: ke,
            date: _e,
            search: Se || '',
            partner: '',
            partner_type: '',
            lab_model: null === ce || void 0 === ce ? void 0 : ce.value,
            status: '',
            type: '',
            country: '',
            school: '',
            classID: null === ae || void 0 === ae ? void 0 : ae.value,
            dispatch: K,
          };
          K((0, z.yC)(e));
        }, [
          K,
          Se,
          null === ce || void 0 === ce ? void 0 : ce.value,
          null === ae || void 0 === ae ? void 0 : ae.value,
          _e,
          ke,
        ]);
        const We = (0, w.map)(null === ge || void 0 === ge ? void 0 : ge.courses, (e, l) => ({
          ...e,
          _id: l + 1,
          title: null === e || void 0 === e ? void 0 : e.title,
          description: null === e || void 0 === e ? void 0 : e.description,
        }));
        return (
          console.log(ke),
          (0, V.jsxs)(V.Fragment, {
            children: [
              (0, V.jsx)(M.t, { title: 'Course' }),
              Ae && (0, V.jsx)(re, { isUpdate: we, setOpenSchoolId: Ce, setOpen: fe, open: Ae }),
              (0, V.jsxs)(c.A, {
                maxWidth: !X.themeStretch && 'xl',
                children: [
                  (0, V.jsx)(T.A, {
                    heading: 'Course',
                    links: [{ name: 'Dashboard', href: j.f.dashboard.root }, { name: 'Course' }],
                    action: (0, V.jsxs)(a.A, {
                      flexDirection: 'row',
                      spacing: 2,
                      children: [
                        (0, V.jsx)(a.A, {
                          direction: 'row',
                          alignItems: 'start',
                          justifyContent: 'flex-end',
                          children:
                            (null === ge ||
                            void 0 === ge ||
                            null === ($ = ge.courses) ||
                            void 0 === $
                              ? void 0
                              : $.length) > 0 &&
                            (0, V.jsxs)(a.A, {
                              spacing: 2,
                              direction: 'row',
                              children: [
                                (0, V.jsx)(r.A, {
                                  sx: {
                                    borderRadius: '8px',
                                    padding: '6px 16px',
                                    fontSize: '14px',
                                    backgroundColor: '#fda92d',
                                    ':hover': { backgroundColor: '#B66816' },
                                  },
                                  children: (0, V.jsxs)(C.CSVLink, {
                                    data: We,
                                    headers: [
                                      { label: 'sl', key: 'sl' },
                                      { label: 'Title', key: 'title' },
                                      { label: 'Description', key: 'description' },
                                    ],
                                    filename: 'Course-List.csv',
                                    style: {
                                      textDecoration: 'none',
                                      color: 'white',
                                      display: 'flex',
                                      alignItems: 'center',
                                    },
                                    children: [
                                      (0, V.jsx)(m.A, { sx: { marginRight: '5px' } }),
                                      'Download (',
                                      ge.courses.length,
                                      ')',
                                    ],
                                  }),
                                }),
                                (0, V.jsx)(y.A, {
                                  href:
                                    null === j.f ||
                                    void 0 === j.f ||
                                    null === (N = j.f.dashboard) ||
                                    void 0 === N
                                      ? void 0
                                      : N.course_category,
                                  children: (0, V.jsx)(r.A, {
                                    startIcon: (0, V.jsx)(v.A, {}),
                                    sx: {
                                      borderRadius: '8px',
                                      padding: '6px 16px',
                                      fontSize: '14px',
                                      backgroundColor: '#fda92d',
                                      ':hover': { backgroundColor: '#B66816' },
                                      color: 'white',
                                    },
                                    children: 'Category',
                                  }),
                                }),
                                (0, V.jsx)(y.A, {
                                  href: j.f.dashboard.course_grade,
                                  children: (0, V.jsx)(r.A, {
                                    startIcon: (0, V.jsx)(E.A, { icon: 'zondicons:badge' }),
                                    sx: {
                                      borderRadius: '8px',
                                      padding: '6px 16px',
                                      fontSize: '14px',
                                      backgroundColor: '#fda92d',
                                      ':hover': { backgroundColor: '#B66816' },
                                      color: 'white',
                                    },
                                    children: 'Grade',
                                  }),
                                }),
                              ],
                            }),
                        }),
                        (0, V.jsx)(y.A, {
                          href:
                            null === j.f ||
                            void 0 === j.f ||
                            null === (G = j.f.dashboard) ||
                            void 0 === G
                              ? void 0
                              : G.course_create,
                          children:
                            se &&
                            (0, V.jsx)(r.A, {
                              variant: 'contained',
                              startIcon: (0, V.jsx)(E.A, { icon: 'mingcute:add-line' }),
                              children: 'New Course',
                            }),
                        }),
                      ],
                    }),
                    sx: { mb: { xs: 3, md: 5 } },
                  }),
                  (0, V.jsxs)(t.A, {
                    children: [
                      (0, V.jsx)(a.A, {
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        children: (0, V.jsx)(_.A, {
                          value: ke,
                          onChange: (e, l) => {
                            De(l), ee.setPage(0);
                          },
                          sx: {
                            px: 2.5,
                            boxShadow: `inset 0 -2px 0 0 ${(0, p.X4)(me.palette.grey[500], 0.08)}`,
                          },
                          children:
                            null === Ee || void 0 === Ee
                              ? void 0
                              : Ee.map((e) =>
                                  (0, V.jsx)(
                                    P.A,
                                    {
                                      value: e.value,
                                      label: e.label,
                                      iconPosition: 'end',
                                      icon: (0, V.jsx)(f.A, {
                                        variant:
                                          'all' === e.value || e.value === ke ? 'filled' : 'soft',
                                        color: e.color,
                                        children: e.count,
                                      }),
                                    },
                                    e.value
                                  )
                                ),
                        }),
                      }),
                      (0, V.jsx)(ue, {
                        onFilters: (e, l) => ye(l),
                        setSelectedClass: de,
                        isSearchAvailable: !0,
                        dateFilter: { state: _e, setState: Pe },
                        setSelectedLabModel: ve,
                        setPage: () => {
                          ee.setPage(0);
                        },
                        setSort: De,
                      }),
                      !(null !== ee && void 0 !== ee && ee.dense) &&
                        ((null === ae || void 0 === ae ? void 0 : ae.label) ||
                          Se ||
                          (null === ce || void 0 === ce ? void 0 : ce.label)) &&
                        (0, V.jsx)(xe, {
                          filters: [
                            {
                              title: 'Class',
                              value: null === ae || void 0 === ae ? void 0 : ae.label,
                            },
                            {
                              title: 'Lab Model',
                              value: null === ce || void 0 === ce ? void 0 : ce.label,
                            },
                            { title: 'Search', value: Se },
                          ],
                          onFilters: Te,
                          onResetFilters: Te,
                          results: null === Ie || void 0 === Ie ? void 0 : Ie.length,
                          sx: { p: 2.5, pt: 0 },
                        }),
                      (0, V.jsxs)(g.A, {
                        sx: { position: 'relative', overflow: 'unset' },
                        children: [
                          (0, V.jsx)(W.Uv, {
                            dense: ee.dense,
                            numSelected:
                              null === (H = ee.selected) || void 0 === H ? void 0 : H.length,
                            rowCount: null === Ie || void 0 === Ie ? void 0 : Ie.length,
                            onSelectAllRows: (e) => {
                              ee.onSelectAllRows(
                                e,
                                Ie.map((e) => e.id)
                              );
                            },
                            action: (0, V.jsxs)(a.A, {
                              direction: 'row',
                              children: [
                                (0, V.jsx)(d.A, {
                                  title: 'Sent',
                                  children: (0, V.jsx)(h.A, {
                                    color: 'primary',
                                    children: (0, V.jsx)(E.A, { icon: 'iconamoon:send-fill' }),
                                  }),
                                }),
                                (0, V.jsx)(d.A, {
                                  title: 'Download',
                                  children: (0, V.jsx)(h.A, {
                                    color: 'primary',
                                    children: (0, V.jsx)(E.A, { icon: 'eva:download-outline' }),
                                  }),
                                }),
                                (0, V.jsx)(d.A, {
                                  title: 'Print',
                                  children: (0, V.jsx)(h.A, {
                                    color: 'primary',
                                    children: (0, V.jsx)(E.A, {
                                      icon: 'solar:printer-minimalistic-bold',
                                    }),
                                  }),
                                }),
                                (0, V.jsx)(d.A, {
                                  title: 'Delete',
                                  children: (0, V.jsx)(h.A, {
                                    color: 'primary',
                                    onClick: le.onTrue,
                                    children: (0, V.jsx)(E.A, {
                                      icon: 'solar:trash-bin-trash-bold',
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          }),
                          (0, V.jsx)(B.A, {
                            children: (0, V.jsxs)(n.A, {
                              size: ee.dense ? 'small' : 'medium',
                              sx: { minWidth: 800 },
                              children: [
                                (0, V.jsx)(W.er, {
                                  order: ee.order,
                                  orderBy: ee.orderBy,
                                  headLabel: Me,
                                  rowCount: null === Ie || void 0 === Ie ? void 0 : Ie.length,
                                  numSelected:
                                    null === (Z = ee.selected) || void 0 === Z ? void 0 : Z.length,
                                  onSort: ee.onSort,
                                }),
                                he &&
                                  (0, V.jsx)(u.A, {
                                    children: (0, V.jsx)(k.A, {
                                      children: (0, V.jsx)(D.A, {
                                        align: 'center',
                                        colSpan: 12,
                                        sx: { py: 3 },
                                        children: (0, V.jsx)(I.A, {
                                          sx: { textAlign: 'center' },
                                          children: (0, V.jsx)(R.A, { color: 'warning' }),
                                        }),
                                      }),
                                    }),
                                  }),
                                (0, V.jsx)(u.A, {
                                  children: (Ie || []).map((e, l) => {
                                    var i;
                                    return (0, V.jsx)(
                                      Y,
                                      {
                                        isDetailsReadAllowed: oe,
                                        isDeleteAllowed: te,
                                        isUpdateAllowed: ne,
                                        index: l,
                                        page: ee.page + 1,
                                        rowsPerPage: je || ee.rowsPerPage || 10,
                                        handleEditClick: qe,
                                        row: e,
                                        selected:
                                          null === ee ||
                                          void 0 === ee ||
                                          null === (i = ee.selected) ||
                                          void 0 === i
                                            ? void 0
                                            : i.includes(e.id),
                                        onSelectRow: () => ee.onSelectRow(e.id),
                                        onViewRow: () => Oe(e.id),
                                        onEditRow: () => Ue(e.id),
                                        onDeleteRow: () => Be(e.id),
                                        loading: he,
                                        colSpan: null === Me || void 0 === Me ? void 0 : Me.length,
                                        sort: ke,
                                        setSort: De,
                                      },
                                      e.id
                                    );
                                  }),
                                }),
                                (0, V.jsx)(W.Sm, { notFound: ze }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      (0, V.jsx)(W.We, {
                        count: Le || 0,
                        page: ee.page,
                        rowsPerPage: ee.rowsPerPage,
                        onPageChange: ee.onChangePage,
                        onRowsPerPageChange: ee.onChangeRowsPerPage,
                        dense: ee.dense,
                        onChangeDense: ee.onChangeDense,
                        identifier: be,
                      }),
                    ],
                  }),
                ],
              }),
              (0, V.jsx)(O.T, {
                open: le.value,
                onClose: le.onFalse,
                title: 'Delete',
                content: (0, V.jsxs)(V.Fragment, {
                  children: [
                    'Are you sure want to delete ',
                    (0, V.jsxs)('strong', { children: [' ', ee.selected.length, ' '] }),
                    ' items?',
                  ],
                }),
                action: (0, V.jsx)(r.A, {
                  variant: 'contained',
                  color: 'error',
                  onClick: () => {
                    le.onFalse();
                  },
                  children: 'Delete',
                }),
              }),
            ],
          })
        );
      }
    },
  },
]);
//# sourceMappingURL=8570.c1f34a12.chunk.js.map
