'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [1769],
  {
    91769: (e, t, l) => {
      l.r(t), l.d(t, { default: () => fe });
      var i = l(65043),
        n = l(84575),
        s = l(74600),
        a = l(94496),
        o = l(49633),
        r = l(12110),
        d = l(29013),
        c = l(90310),
        u = l(40360),
        h = l(96446),
        x = l(30743),
        g = l(77804),
        p = l(80899),
        m = l(24858),
        v = l(18403),
        j = l(79456),
        A = l(38246),
        y = l(26240),
        b = l(30344),
        f = l(83462),
        S = l(4219),
        C = l(35316),
        w = l(45376),
        _ = l(67784),
        k = l(29347),
        P = l(55),
        I = l(8108),
        L = l(77105),
        O = l(70579);
      function R(e) {
        let { open: t, setOpen: l, isUpdate: n } = e;
        const a = (0, y.A)(),
          r = (0, b.A)(a.breakpoints.down('md')),
          d = (0, j.wA)(),
          { loading: c, countryList: u } = (0, j.d4)((e) => ({
            loading: e.state.loading,
            countryList: e.country.country,
          })),
          x = Boolean(null === n || void 0 === n ? void 0 : n._id),
          [g, R] = (0, i.useState)(null),
          [N, W] = (0, i.useState)(''),
          F = (0, i.useMemo)(
            () => ({ name: (null === n || void 0 === n ? void 0 : n.name) || '' }),
            [n]
          ),
          U = p.Ik().shape({ name: p.Yj().required('Name is required') }),
          D = (0, m.mN)({ resolver: (0, v.t)(U), defaultValues: F }),
          {
            reset: T,
            handleSubmit: q,
            formState: { isSubmitting: z },
          } = D,
          E = q(async (e) => {
            if (x)
              d(
                (0, I.J4)({
                  state: { ...e, country: null === g || void 0 === g ? void 0 : g.value },
                  stateId: n._id,
                  dispatch: d,
                })
              );
            else {
              const t = { ...e, country: null === g || void 0 === g ? void 0 : g.value };
              d((0, I.ur)({ state: t, dispatch: d, handleClose: H }));
            }
          });
        (0, i.useEffect)(() => {
          const e = { page: 1, search: N, dispatch: d, limit: 10 };
          d((0, P.Up)(e));
        }, [d, N]),
          (0, i.useEffect)(() => {
            if (n && n.country) {
              const e = { label: n.country.name, value: n.country._id };
              R(e);
            }
          }, [n]);
        const B = [
            { label: 'All', value: '' },
            ...(u.countries || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          $ = (e) => {
            W(e.target.value);
          },
          H = () => {
            l(!1), T(F), R(null);
          };
        return (0, O.jsxs)(f.A, {
          fullScreen: r,
          open: t,
          onClose: H,
          'aria-labelledby': 'responsive-dialog-title',
          children: [
            (0, O.jsx)(S.A, {
              id: 'responsive-dialog-title',
              children: x ? 'Update State' : 'Create State',
            }),
            (0, O.jsx)(C.A, {
              sx: { minWidth: '450px' },
              children: (0, O.jsxs)(L.Ay, {
                methods: D,
                onSubmit: E,
                children: [
                  (0, O.jsxs)(s.A, {
                    direction: 'column',
                    spacing: 2,
                    mt: 1,
                    children: [
                      (0, O.jsx)(L.o3, {
                        required: !0,
                        name: 'name',
                        label: 'Name',
                        fullWidth: !0,
                      }),
                      (0, O.jsx)(w.A, {
                        id: 'country-select',
                        options: B,
                        autoHighlight: !0,
                        getOptionLabel: (e) => e.label || '',
                        onChange: (e, t) => {
                          R(t || null);
                        },
                        value: g,
                        renderOption: (e, t) =>
                          (0, O.jsx)(h.A, {
                            component: 'li',
                            sx: { '& > img': { mr: 2, flexShrink: 0 } },
                            ...e,
                            children: t.label,
                          }),
                        renderInput: (e) =>
                          (0, O.jsx)(_.A, {
                            ...e,
                            name: 'country',
                            label: 'Country',
                            onChange: $,
                            inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                            fullWidth: !0,
                          }),
                        fullWidth: !0,
                      }),
                    ],
                  }),
                  (0, O.jsxs)(k.A, {
                    sx: { mt: 3 },
                    children: [
                      (0, O.jsx)(o.A, { onClick: H, sx: { color: 'black' }, children: 'Cancel' }),
                      (0, O.jsx)(A.A, {
                        type: 'submit',
                        variant: 'contained',
                        color: 'success',
                        loading: z || c,
                        children: x ? 'Update' : 'Create',
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      var N = l(57151),
        W = l(71108);
      function F(e) {
        let { open: t, setOpen: l, isUpdate: n } = e;
        const a = (0, y.A)(),
          r = (0, b.A)(a.breakpoints.down('md')),
          d = (0, j.wA)(),
          { loading: c, districtList: u } = (0, j.d4)((e) => ({
            loading: e.taluk.loading,
            districtList: e.district.district,
          })),
          x = Boolean(null === n || void 0 === n ? void 0 : n._id),
          [g, P] = (0, i.useState)(null),
          [I, R] = (0, i.useState)(''),
          F = (0, i.useMemo)(
            () => ({ name: (null === n || void 0 === n ? void 0 : n.name) || '' }),
            [n]
          ),
          U = p.Ik().shape({ name: p.Yj().required('Name is required') }),
          D = (0, m.mN)({ resolver: (0, v.t)(U), defaultValues: F }),
          { reset: T, handleSubmit: q } = D,
          z = q(async (e) => {
            if (x)
              d(
                (0, W.VE)({
                  state: { ...e, district: null === g || void 0 === g ? void 0 : g.value },
                  districtId: n._id,
                  dispatch: d,
                  handleClose: $,
                })
              );
            else {
              const t = { ...e, district: null === g || void 0 === g ? void 0 : g.value };
              d((0, W.aB)({ state: t, dispatch: d, handleClose: $ }));
            }
          });
        (0, i.useEffect)(() => {
          const e = { page: 1, search: I, dispatch: d, limit: 10 };
          d((0, N.If)(e));
        }, [d, I]),
          (0, i.useEffect)(() => {
            if (n && n.district) {
              const e = { label: n.district.name, value: n.district._id };
              P(e);
            }
          }, [n]);
        const E = [
            { label: 'All', value: '' },
            ...(u.districts || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          B = (e) => {
            R(e.target.value);
          },
          $ = () => {
            l(!1), T(F), P(null);
          };
        return (0, O.jsxs)(f.A, {
          fullScreen: r,
          open: t,
          onClose: $,
          'aria-labelledby': 'responsive-dialog-title',
          children: [
            (0, O.jsx)(S.A, {
              id: 'responsive-dialog-title',
              children: x ? 'Update Taluk' : 'Create Taluk',
            }),
            (0, O.jsx)(C.A, {
              sx: { minWidth: '450px' },
              children: (0, O.jsxs)(L.Ay, {
                methods: D,
                onSubmit: z,
                children: [
                  (0, O.jsxs)(s.A, {
                    direction: 'column',
                    spacing: 2,
                    mt: 1,
                    children: [
                      (0, O.jsx)(L.o3, {
                        required: !0,
                        name: 'name',
                        label: 'Name',
                        fullWidth: !0,
                      }),
                      (0, O.jsx)(w.A, {
                        id: 'country-select',
                        options: E,
                        autoHighlight: !0,
                        getOptionLabel: (e) => e.label || '',
                        onChange: (e, t) => {
                          P(t || null);
                        },
                        value: g,
                        renderOption: (e, t) =>
                          (0, O.jsx)(h.A, {
                            component: 'li',
                            sx: { '& > img': { mr: 2, flexShrink: 0 } },
                            ...e,
                            children: t.label,
                          }),
                        renderInput: (e) =>
                          (0, O.jsx)(_.A, {
                            ...e,
                            name: 'district',
                            label: 'District',
                            onChange: B,
                            inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                            fullWidth: !0,
                          }),
                        fullWidth: !0,
                      }),
                    ],
                  }),
                  (0, O.jsxs)(k.A, {
                    sx: { mt: 3 },
                    children: [
                      (0, O.jsx)(o.A, { onClick: $, sx: { color: 'black' }, children: 'Cancel' }),
                      (0, O.jsx)(A.A, {
                        type: 'submit',
                        variant: 'contained',
                        color: 'success',
                        loading: c,
                        children: x ? 'Update' : 'Create',
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      var U = l(94304);
      function D(e) {
        let { open: t, setOpen: l, isUpdate: n } = e;
        const a = (0, y.A)(),
          r = (0, b.A)(a.breakpoints.down('md')),
          d = (0, j.wA)(),
          { loading: c } = (0, j.d4)((e) => ({ loading: e.country.loading })),
          u = Boolean(null === n || void 0 === n ? void 0 : n._id),
          [h, x] = (0, i.useState)([]),
          [g, w] = (0, i.useState)(''),
          _ = (0, i.useMemo)(
            () => ({
              name: (null === n || void 0 === n ? void 0 : n.name) || '',
              country_code: (null === n || void 0 === n ? void 0 : n.country_code) || '',
              currency: (null === n || void 0 === n ? void 0 : n.currency) || '',
              currency_symbol: (null === n || void 0 === n ? void 0 : n.currency_symbol) || '',
              flag_image: '',
            }),
            [
              null === n || void 0 === n ? void 0 : n.country_code,
              null === n || void 0 === n ? void 0 : n.currency,
              null === n || void 0 === n ? void 0 : n.currency_symbol,
              null === n || void 0 === n ? void 0 : n.name,
            ]
          );
        (0, i.useEffect)(() => {
          u &&
            (x(null !== n && void 0 !== n && n.flag_image ? [n.flag_image] : []),
            w((null === n || void 0 === n ? void 0 : n.flag_image) || ''));
        }, [u, n]);
        const I = p
            .Ik()
            .shape({
              name: p.Yj().required('Name is required'),
              country_code: p.Yj().required('Country code is required'),
              currency: p.Yj().required('Currency is required'),
              currency_symbol: p.Yj().required('Currency symbol is required'),
              flag_image: p.gl().required('Flag image is required').nullable(),
            }),
          R = (0, m.mN)({ resolver: (0, v.t)(I), defaultValues: _ }),
          { reset: N, handleSubmit: W } = R,
          F = () => {
            l(!1), N(_), x([]), w('');
          },
          D = W(async (e) => {
            const t = { ...e, flag_image: h[0] || g };
            d(
              u
                ? (0, P.gD)({ state: t, countryId: n._id, dispatch: d, handleClose: F })
                : (0, P.Fk)({ state: t, dispatch: d, handleClose: F })
            );
          });
        return (0, O.jsxs)(f.A, {
          fullScreen: r,
          open: t,
          onClose: F,
          'aria-labelledby': 'responsive-dialog-title',
          children: [
            (0, O.jsx)(S.A, {
              id: 'responsive-dialog-title',
              children: u ? 'Update Country' : 'Create Country',
            }),
            (0, O.jsx)(C.A, {
              sx: { minWidth: '450px' },
              children: (0, O.jsxs)(L.Ay, {
                methods: R,
                onSubmit: D,
                children: [
                  (0, O.jsxs)(s.A, {
                    spacing: 3,
                    children: [
                      (0, O.jsx)(s.A, {
                        spacing: 2,
                        direction: 'row',
                        mt: 2,
                        children: (0, O.jsx)(L.o3, {
                          required: !0,
                          name: 'name',
                          label: 'Name',
                          fullWidth: !0,
                        }),
                      }),
                      (0, O.jsxs)(s.A, {
                        spacing: 2,
                        direction: 'row',
                        children: [
                          (0, O.jsx)(L.o3, {
                            required: !0,
                            name: 'country_code',
                            label: 'Country Code',
                            fullWidth: !0,
                          }),
                          (0, O.jsx)(L.o3, {
                            required: !0,
                            name: 'currency',
                            label: 'Currency',
                            fullWidth: !0,
                          }),
                          (0, O.jsx)(L.o3, {
                            required: !0,
                            name: 'currency_symbol',
                            label: 'Currency Symbol',
                            fullWidth: !0,
                          }),
                        ],
                      }),
                      (0, O.jsx)(U.D, {
                        uploadUrl: 'stemxpert',
                        setImagesPreview: x,
                        imagesPreview: h,
                        title: 'Upload Image',
                        isMultiple: !1,
                        imageSize: 4,
                        isUpdate: u,
                      }),
                      u &&
                        g &&
                        !h.length &&
                        (0, O.jsxs)(s.A, {
                          direction: 'column',
                          spacing: 2,
                          mt: 2,
                          children: [
                            (0, O.jsx)('img', { src: g, alt: 'Existing Flag', width: '100%' }),
                            (0, O.jsx)(o.A, {
                              variant: 'outlined',
                              color: 'error',
                              onClick: () => {
                                x([]), w('');
                              },
                              children: 'Delete Existing Image',
                            }),
                          ],
                        }),
                    ],
                  }),
                  (0, O.jsxs)(k.A, {
                    sx: { mt: 3 },
                    children: [
                      (0, O.jsx)(o.A, { onClick: F, sx: { color: 'black' }, children: 'Cancel' }),
                      (0, O.jsx)(A.A, {
                        type: 'submit',
                        variant: 'contained',
                        color: 'success',
                        loading: c,
                        children: u ? 'Update' : 'Create',
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      function T(e) {
        let { open: t, setOpen: l, isUpdate: n } = e;
        const a = (0, y.A)(),
          r = (0, b.A)(a.breakpoints.down('md')),
          d = (0, j.wA)(),
          { loading: c, stateList: u } = (0, j.d4)((e) => ({
            loading: e.district.loading,
            stateList: e.state.stateList,
          })),
          x = Boolean(null === n || void 0 === n ? void 0 : n._id),
          [g, P] = (0, i.useState)(null),
          [R, W] = (0, i.useState)(''),
          F = (0, i.useMemo)(
            () => ({ name: (null === n || void 0 === n ? void 0 : n.name) || '' }),
            [n]
          ),
          U = p.Ik().shape({ name: p.Yj().required('Name is required') }),
          D = (0, m.mN)({ resolver: (0, v.t)(U), defaultValues: F }),
          { reset: T, handleSubmit: q } = D,
          z = q(async (e) => {
            if (x)
              d(
                (0, N.kh)({
                  state: { ...e, state: null === g || void 0 === g ? void 0 : g.value },
                  districtId: n._id,
                  dispatch: d,
                  handleClose: $,
                })
              );
            else {
              const t = { ...e, state: null === g || void 0 === g ? void 0 : g.value };
              d((0, N.Fr)({ state: t, dispatch: d, handleClose: $ }));
            }
          });
        (0, i.useEffect)(() => {
          const e = { page: 1, search: R, dispatch: d, limit: 10 };
          d((0, I.Jd)(e));
        }, [d, R]),
          (0, i.useEffect)(() => {
            if (n && n.state) {
              const e = { label: n.state.name, value: n.state._id };
              P(e);
            }
          }, [n]);
        const E = [
            { label: 'All', value: '' },
            ...(u.states || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          B = (e) => {
            W(e.target.value);
          },
          $ = () => {
            l(!1), T(F), P(null);
          };
        return (0, O.jsxs)(f.A, {
          fullScreen: r,
          open: t,
          onClose: $,
          'aria-labelledby': 'responsive-dialog-title',
          children: [
            (0, O.jsx)(S.A, {
              id: 'responsive-dialog-title',
              children: x ? 'Update District' : 'Create District',
            }),
            (0, O.jsx)(C.A, {
              sx: { minWidth: '450px' },
              children: (0, O.jsxs)(L.Ay, {
                methods: D,
                onSubmit: z,
                children: [
                  (0, O.jsxs)(s.A, {
                    direction: 'column',
                    spacing: 2,
                    mt: 1,
                    children: [
                      (0, O.jsx)(L.o3, {
                        required: !0,
                        name: 'name',
                        label: 'Name',
                        fullWidth: !0,
                      }),
                      (0, O.jsx)(w.A, {
                        id: 'state-select',
                        options: E,
                        autoHighlight: !0,
                        getOptionLabel: (e) => e.label || '',
                        onChange: (e, t) => {
                          P(t || null);
                        },
                        value: g,
                        renderOption: (e, t) =>
                          (0, O.jsx)(h.A, {
                            component: 'li',
                            sx: { '& > img': { mr: 2, flexShrink: 0 } },
                            ...e,
                            children: t.label,
                          }),
                        renderInput: (e) =>
                          (0, O.jsx)(_.A, {
                            ...e,
                            name: 'district',
                            label: 'State',
                            onChange: B,
                            inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                            fullWidth: !0,
                          }),
                        fullWidth: !0,
                      }),
                    ],
                  }),
                  (0, O.jsxs)(k.A, {
                    sx: { mt: 3 },
                    children: [
                      (0, O.jsx)(o.A, { onClick: $, sx: { color: 'black' }, children: 'Cancel' }),
                      (0, O.jsx)(A.A, {
                        type: 'submit',
                        variant: 'contained',
                        color: 'success',
                        loading: c,
                        children: x ? 'Update' : 'Create',
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        });
      }
      var q = l(79650),
        z = l(71806),
        E = l(73460),
        B = l(68738),
        $ = l(39652),
        H = l(8555),
        V = l(97334),
        Y = l(7805),
        M = l(71716),
        J = l(50402);
      function X(e) {
        let { row: t, selected: l, onDelete: n } = e;
        const { country: o, name: r } = t,
          [d, c] = (0, i.useState)(!1),
          [u, h] = (0, i.useState)(!1);
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsxs)(B.A, {
              hover: !0,
              selected: l,
              children: [
                (0, O.jsx)($.A, { align: 'left', children: r }),
                (0, O.jsx)($.A, {
                  children: (0, O.jsx)(a.A, {
                    variant: 'body2',
                    children: null === o || void 0 === o ? void 0 : o.name,
                  }),
                }),
                (0, O.jsxs)(s.A, {
                  direction: 'row',
                  children: [
                    (0, O.jsx)(M.A, {
                      size: 'large',
                      color: 'inherit',
                      onClick: () => c(!0),
                      children: (0, O.jsx)(g.A, { icon: 'eva:edit-fill' }),
                    }),
                    (0, O.jsx)(M.A, {
                      size: 'large',
                      color: 'error',
                      onClick: () => {
                        h(!0);
                      },
                      children: (0, O.jsx)(g.A, { icon: 'eva:trash-2-outline' }),
                    }),
                  ],
                }),
              ],
            }),
            d && (0, O.jsx)(R, { open: d, setOpen: c, isUpdate: t }),
            u &&
              (0, O.jsx)(J.A, {
                open: u,
                setOpen: h,
                onConfirmClick: () => {
                  console.log('delte fucntion row'), h(!1), n(t._id);
                },
                item: t,
                title: r,
              }),
          ],
        });
      }
      var G = l(68903),
        K = l(51787);
      function Q(e) {
        let { searchValue: t, setSelectedcountry: l, onSearch: n, setPage: s } = e;
        const a = (0, j.wA)(),
          { countryList: o } = (0, j.d4)((e) => ({
            loading: e.partner.loading,
            countryList: e.country.country,
          })),
          [r, d] = (0, i.useState)('');
        (0, i.useEffect)(() => {
          const e = { page: 1, search: r, dispatch: a, limit: 10 };
          a((0, P.Up)(e));
        }, [a, r]);
        const c = [
            { label: 'All', value: '' },
            ...(o.countries || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          u = (e) => {
            d(e.target.value);
          };
        return (0, O.jsxs)(G.Ay, {
          container: !0,
          item: !0,
          spacing: 2,
          p: 2.5,
          children: [
            (0, O.jsx)(G.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, O.jsx)(_.A, {
                sx: { width: '100%' },
                size: 'small',
                placeholder: 'Search state',
                value: t,
                onChange: (e) => {
                  return (t = e.target.value), n(t), void s(0);
                  var t;
                },
                InputProps: {
                  startAdornment: (0, O.jsx)(K.A, {
                    position: 'start',
                    children: (0, O.jsx)(g.A, {
                      icon: 'eva:search-fill',
                      sx: { color: 'text.disabled', width: 20, height: 20 },
                    }),
                  }),
                },
              }),
            }),
            (0, O.jsx)(G.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, O.jsx)(w.A, {
                id: 'partnerType-select-demo',
                options: c,
                autoHighlight: !0,
                size: 'small',
                getOptionLabel: (e) => e.label,
                onChange: (e, t) => {
                  l(t || ''), s(0);
                },
                renderOption: (e, t) =>
                  (0, O.jsx)(h.A, {
                    component: 'li',
                    sx: { '& > img': { mr: 2, flexShrink: 0 } },
                    ...e,
                    children: t.label,
                  }),
                renderInput: (e) =>
                  (0, O.jsx)(_.A, {
                    ...e,
                    label: 'Country',
                    onChange: u,
                    inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                  }),
              }),
            }),
          ],
        });
      }
      const Z = [
        { _id: 'name', label: 'Name ', alignRight: !1 },
        { _id: 'country', label: 'Country', alignRight: !1 },
        { _id: '', label: 'Action', alignRight: !1 },
      ];
      function ee() {
        var e, t;
        const l = (0, j.wA)(),
          { loading: n, stateList: o } = (0, j.d4)((e) => ({
            loading: e.state.loading,
            stateList: e.state.stateList,
          })),
          [d, c] = (0, i.useState)({ tab: 0, label: 'states' }),
          [u, h] = (0, i.useState)('asc'),
          [g, p] = (0, i.useState)(''),
          [m, v] = (0, i.useState)(''),
          [A, y] = (0, i.useState)([]),
          [b, f] = (0, i.useState)(''),
          [S, C] = (0, i.useState)(0),
          [w, _] = (0, i.useState)(5),
          k = null === o || void 0 === o ? void 0 : o.total,
          P = sessionStorage.getItem('rowsPerPage_state');
        (0, i.useEffect)(() => {
          const e = {
            page: S + 1,
            search: b,
            country: null === m || void 0 === m ? void 0 : m.value,
            dispatch: l,
            limit: P || w,
          };
          l((0, I.Jd)(e));
        }, [l, S, w, b, P, null === m || void 0 === m ? void 0 : m.value]);
        const L = (e) => {
          const t = { dispatch: l, stateId: e };
          l((0, I.z2)(t));
        };
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(x.t, { title: 'Region' }),
            (0, O.jsxs)(r.A, {
              children: [
                (0, O.jsx)(s.A, {
                  direction: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  display: 'flex',
                  children: (0, O.jsx)(Q, {
                    numSelected: A.length,
                    filterName: b,
                    onSearch: f,
                    setSelectedcountry: v,
                    setType: c,
                    type: d,
                    heading: {
                      title: 'Country list',
                      subTitle: `Total ${null === o || void 0 === o ? void 0 : o.total} Country`,
                    },
                    setPage: C,
                  }),
                }),
                (0, O.jsx)(q.A, {
                  sx: { minWidth: 800 },
                  children: (0, O.jsx)(z.A, {
                    children: n
                      ? (0, O.jsx)(E.A, {
                          children: (0, O.jsx)(B.A, {
                            children: (0, O.jsx)($.A, {
                              align: 'center',
                              colSpan: 12,
                              sx: { py: 3 },
                              children: (0, O.jsx)(H.A, {
                                sx: { textAlign: 'center' },
                                children: (0, O.jsx)(V.A, { color: 'warning' }),
                              }),
                            }),
                          }),
                        })
                      : (0, O.jsx)(O.Fragment, {
                          children:
                            0 ===
                            (null === o || void 0 === o || null === (e = o.states) || void 0 === e
                              ? void 0
                              : e.length)
                              ? (0, O.jsx)(E.A, {
                                  children: (0, O.jsx)(B.A, {
                                    children: (0, O.jsx)($.A, {
                                      align: 'center',
                                      colSpan: 12,
                                      sx: { py: 3 },
                                      children: (0, O.jsxs)(H.A, {
                                        sx: { textAlign: 'center' },
                                        children: [
                                          (0, O.jsx)(a.A, {
                                            variant: 'h6',
                                            paragraph: !0,
                                            children: 'No States yet!',
                                          }),
                                          (0, O.jsxs)(a.A, {
                                            variant: 'body2',
                                            children: [
                                              'No results found \xa0',
                                              (0, O.jsx)('br', {}),
                                              ' Try checking for typos or using complete words.',
                                            ],
                                          }),
                                        ],
                                      }),
                                    }),
                                  }),
                                })
                              : (0, O.jsxs)(O.Fragment, {
                                  children: [
                                    (0, O.jsx)(Y.er, {
                                      order: u,
                                      orderBy: g,
                                      headLabel: Z,
                                      rowCount: k,
                                      onRequestSort: (e, t) => {
                                        h(g === t && 'asc' === u ? 'desc' : 'asc'), p(t);
                                      },
                                      numSelected: A.length,
                                      onSelectAllClick: (e) => {
                                        if (e.target.checked) {
                                          var t;
                                          const e =
                                            null === o ||
                                            void 0 === o ||
                                            null === (t = o.list) ||
                                            void 0 === t
                                              ? void 0
                                              : t.map((e) => e._id);
                                          y(e);
                                        } else y([]);
                                      },
                                    }),
                                    (0, O.jsx)(E.A, {
                                      children:
                                        null === o ||
                                        void 0 === o ||
                                        null === (t = o.states) ||
                                        void 0 === t
                                          ? void 0
                                          : t.map((e) =>
                                              (0, O.jsx)(
                                                X,
                                                {
                                                  row: e,
                                                  onSelectRow: () =>
                                                    y((t) =>
                                                      t.includes(e._id)
                                                        ? t.filter((t) => t !== e._id)
                                                        : [...t, e._id]
                                                    ),
                                                  onDelete: L,
                                                },
                                                e._id
                                              )
                                            ),
                                    }),
                                  ],
                                }),
                        }),
                  }),
                }),
                (0, O.jsx)(Y.We, {
                  count: k,
                  page: S,
                  rowsPerPage: w,
                  onPageChange: (e, t) => {
                    C(t);
                  },
                  onRowsPerPageChange: (e) => {
                    C(0), _(parseInt(e.target.value, 10));
                  },
                }),
              ],
            }),
          ],
        });
      }
      function te(e) {
        let { row: t, selected: l, onDelete: n } = e;
        const { district: o, name: r } = t,
          [d, c] = (0, i.useState)(!1),
          [u, h] = (0, i.useState)(!1),
          { state: x } = o,
          { country: p } = x;
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsxs)(B.A, {
              hover: !0,
              selected: l,
              children: [
                (0, O.jsx)($.A, { children: (0, O.jsx)(a.A, { variant: 'body2', children: r }) }),
                (0, O.jsx)($.A, {
                  children: (0, O.jsx)(a.A, {
                    variant: 'body2',
                    children: null === o || void 0 === o ? void 0 : o.name,
                  }),
                }),
                (0, O.jsx)($.A, {
                  children: (0, O.jsx)(a.A, {
                    variant: 'body2',
                    children: null === x || void 0 === x ? void 0 : x.name,
                  }),
                }),
                (0, O.jsx)($.A, {
                  align: 'left',
                  children: null === p || void 0 === p ? void 0 : p.name,
                }),
                (0, O.jsxs)(s.A, {
                  direction: 'row',
                  children: [
                    (0, O.jsx)(M.A, {
                      size: 'large',
                      color: 'inherit',
                      onClick: () => c(!0),
                      children: (0, O.jsx)(g.A, { icon: 'eva:edit-fill' }),
                    }),
                    (0, O.jsx)(M.A, {
                      size: 'large',
                      color: 'error',
                      onClick: () => {
                        h(!0);
                      },
                      children: (0, O.jsx)(g.A, { icon: 'eva:trash-2-outline' }),
                    }),
                  ],
                }),
              ],
            }),
            d && (0, O.jsx)(F, { open: d, setOpen: c, isUpdate: t }),
            u &&
              (0, O.jsx)(J.A, {
                open: u,
                setOpen: h,
                onConfirmClick: () => {
                  h(!1), n(t._id);
                },
                title: `Delete ${r}?`,
              }),
          ],
        });
      }
      function le(e) {
        let {
          searchValue: t,
          setSelectedState: l,
          selectedcountry: n,
          setSelectedcountry: s,
          setSelectedDistrict: a,
          selectedState: o,
          onSearch: r,
          setPage: d,
        } = e;
        console.log('selectedState', o);
        const c = (0, j.wA)(),
          {
            countryList: u,
            stateList: x,
            districtList: p,
          } = (0, j.d4)((e) => ({
            loading: e.taluk.loading,
            countryList: e.country.country,
            stateList: e.state.stateList,
            districtList: e.district.district,
          })),
          [m, v] = (0, i.useState)(''),
          [A, y] = (0, i.useState)(''),
          [b, f] = (0, i.useState)('');
        (0, i.useEffect)(() => {
          const e = { page: 1, search: m, dispatch: c, limit: 10 };
          c((0, P.Up)(e));
        }, [c, m]);
        const S = [
            { label: 'All', value: '' },
            ...(u.countries || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          C = (e) => {
            v(e.target.value);
          };
        (0, i.useEffect)(() => {
          const e = {
            page: 1,
            search: A,
            country: null === n || void 0 === n ? void 0 : n.value,
            dispatch: c,
            limit: 10,
          };
          c((0, I.Jd)(e));
        }, [c, null === n || void 0 === n ? void 0 : n.value, A]);
        const k = [
            { label: 'All', value: '' },
            ...(x.states || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          L = (e) => {
            y(e.target.value);
          };
        (0, i.useEffect)(() => {
          const e = {
            page: 1,
            search: b,
            state: null === o || void 0 === o ? void 0 : o.value,
            dispatch: c,
            limit: 10,
          };
          c((0, N.If)(e));
        }, [c, o.value, b]);
        const R = [
            { label: 'All', value: '' },
            ...(p.districts || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          W = (e) => {
            f(e.target.value);
          };
        return (0, O.jsxs)(G.Ay, {
          container: !0,
          item: !0,
          spacing: 2,
          p: 2.5,
          children: [
            (0, O.jsx)(G.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, O.jsx)(_.A, {
                sx: { width: '100%' },
                size: 'small',
                placeholder: 'Search taluk',
                value: t,
                onChange: (e) => {
                  return (t = e.target.value), r(t), void d(0);
                  var t;
                },
                InputProps: {
                  startAdornment: (0, O.jsx)(K.A, {
                    position: 'start',
                    children: (0, O.jsx)(g.A, {
                      icon: 'eva:search-fill',
                      sx: { color: 'text.disabled', width: 20, height: 20 },
                    }),
                  }),
                },
              }),
            }),
            (0, O.jsx)(G.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, O.jsx)(w.A, {
                id: 'partnerType-select-demo',
                options: S,
                autoHighlight: !0,
                size: 'small',
                getOptionLabel: (e) => e.label,
                onChange: (e, t) => {
                  s(t || ''), d(0);
                },
                renderOption: (e, t) =>
                  (0, O.jsx)(h.A, {
                    component: 'li',
                    sx: { '& > img': { mr: 2, flexShrink: 0 } },
                    ...e,
                    children: t.label,
                  }),
                renderInput: (e) =>
                  (0, O.jsx)(_.A, {
                    ...e,
                    label: 'Country',
                    onChange: C,
                    inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                  }),
              }),
            }),
            (0, O.jsx)(G.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, O.jsx)(w.A, {
                id: 'partnerType-select-demo',
                options: k,
                autoHighlight: !0,
                size: 'small',
                getOptionLabel: (e) => e.label,
                onChange: (e, t) => {
                  l(t || ''), d(0);
                },
                renderOption: (e, t) =>
                  (0, O.jsx)(h.A, {
                    component: 'li',
                    sx: { '& > img': { mr: 2, flexShrink: 0 } },
                    ...e,
                    children: t.label,
                  }),
                renderInput: (e) =>
                  (0, O.jsx)(_.A, {
                    ...e,
                    label: 'State',
                    onChange: L,
                    inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                  }),
              }),
            }),
            (0, O.jsx)(G.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, O.jsx)(w.A, {
                id: 'partnerType-select-demo',
                options: R,
                autoHighlight: !0,
                size: 'small',
                getOptionLabel: (e) => e.label,
                onChange: (e, t) => {
                  a(t || ''), d(0);
                },
                renderOption: (e, t) =>
                  (0, O.jsx)(h.A, {
                    component: 'li',
                    sx: { '& > img': { mr: 2, flexShrink: 0 } },
                    ...e,
                    children: t.label,
                  }),
                renderInput: (e) =>
                  (0, O.jsx)(_.A, {
                    ...e,
                    label: 'District',
                    onChange: W,
                    inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                  }),
              }),
            }),
          ],
        });
      }
      const ie = [
        { _id: 'name', label: 'Name', alignRight: !1 },
        { _id: 'district', label: 'District ', alignRight: !1 },
        { _id: 'state', label: 'State', alignRight: !1 },
        { _id: 'country', label: 'Country', alignRight: !1 },
        { _id: '', label: 'Action', alignRight: !0 },
      ];
      function ne() {
        var e, t;
        const l = (0, j.wA)(),
          { loading: n, talukList: o } = (0, j.d4)((e) => ({
            loading: e.country.loading,
            talukList: e.taluk.taluk,
          })),
          [d, c] = (0, i.useState)({ tab: 0, label: 'courses' }),
          [u, h] = (0, i.useState)('asc'),
          [g, p] = (0, i.useState)(''),
          [m, v] = (0, i.useState)(''),
          [A, y] = (0, i.useState)(''),
          [b, f] = (0, i.useState)(''),
          [S, C] = (0, i.useState)([]),
          [w, _] = (0, i.useState)(''),
          [k, P] = (0, i.useState)(0),
          [I, L] = (0, i.useState)(5),
          R = null === o || void 0 === o ? void 0 : o.total,
          N = sessionStorage.getItem('rowsPerPage_taluk');
        (0, i.useEffect)(() => {
          const e = {
            page: k + 1,
            search: w,
            country: null === m || void 0 === m ? void 0 : m.value,
            state: null === A || void 0 === A ? void 0 : A.value,
            district: null === b || void 0 === b ? void 0 : b.value,
            dispatch: l,
            limit: N || I,
          };
          l((0, W.bs)(e));
        }, [
          l,
          k,
          I,
          w,
          N,
          null === A || void 0 === A ? void 0 : A.value,
          null === b || void 0 === b ? void 0 : b.value,
          null === m || void 0 === m ? void 0 : m.value,
        ]);
        const F = (e) => {
          console.log('id in page', e);
          const t = { dispatch: l, talukId: e };
          l((0, W.v4)(t));
        };
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(x.t, { title: 'Region' }),
            (0, O.jsxs)(r.A, {
              children: [
                (0, O.jsx)(s.A, {
                  direction: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  display: 'flex',
                  children: (0, O.jsx)(le, {
                    numSelected: S.length,
                    filterName: w,
                    onSearch: _,
                    setSelectedDistrict: f,
                    selectedState: A,
                    setSelectedState: y,
                    selectedcountry: m,
                    setSelectedcountry: v,
                    setType: c,
                    type: d,
                    setPage: P,
                    heading: {
                      title: 'Country list',
                      subTitle: `Total ${null === o || void 0 === o ? void 0 : o.total} Country`,
                    },
                  }),
                }),
                (0, O.jsx)(q.A, {
                  sx: { minWidth: 800 },
                  children: (0, O.jsx)(z.A, {
                    children: n
                      ? (0, O.jsx)(E.A, {
                          children: (0, O.jsx)(B.A, {
                            children: (0, O.jsx)($.A, {
                              align: 'center',
                              colSpan: 12,
                              sx: { py: 3 },
                              children: (0, O.jsx)(H.A, {
                                sx: { textAlign: 'center' },
                                children: (0, O.jsx)(V.A, { color: 'warning' }),
                              }),
                            }),
                          }),
                        })
                      : (0, O.jsx)(O.Fragment, {
                          children:
                            0 ===
                            (null === o || void 0 === o || null === (e = o.taluks) || void 0 === e
                              ? void 0
                              : e.length)
                              ? (0, O.jsx)(E.A, {
                                  children: (0, O.jsx)(B.A, {
                                    children: (0, O.jsx)($.A, {
                                      align: 'center',
                                      colSpan: 12,
                                      sx: { py: 3 },
                                      children: (0, O.jsxs)(H.A, {
                                        sx: { textAlign: 'center' },
                                        children: [
                                          (0, O.jsx)(a.A, {
                                            variant: 'h6',
                                            paragraph: !0,
                                            children: 'No Taluks yet!',
                                          }),
                                          (0, O.jsxs)(a.A, {
                                            variant: 'body2',
                                            children: [
                                              'No results found \xa0',
                                              (0, O.jsx)('br', {}),
                                              ' Try checking for typos or using complete words.',
                                            ],
                                          }),
                                        ],
                                      }),
                                    }),
                                  }),
                                })
                              : (0, O.jsxs)(O.Fragment, {
                                  children: [
                                    (0, O.jsx)(Y.er, {
                                      order: u,
                                      orderBy: g,
                                      headLabel: ie,
                                      rowCount: R,
                                      onRequestSort: (e, t) => {
                                        h(g === t && 'asc' === u ? 'desc' : 'asc'), p(t);
                                      },
                                      numSelected: S.length,
                                      onSelectAllClick: (e) => {
                                        if (e.target.checked) {
                                          var t;
                                          const e =
                                            null === o ||
                                            void 0 === o ||
                                            null === (t = o.list) ||
                                            void 0 === t
                                              ? void 0
                                              : t.map((e) => e._id);
                                          C(e);
                                        } else C([]);
                                      },
                                    }),
                                    (0, O.jsx)(E.A, {
                                      children:
                                        null === o ||
                                        void 0 === o ||
                                        null === (t = o.taluks) ||
                                        void 0 === t
                                          ? void 0
                                          : t.map((e) =>
                                              (0, O.jsx)(
                                                te,
                                                {
                                                  row: e,
                                                  selected: S.includes(e._id),
                                                  onSelectRow: () =>
                                                    C((t) =>
                                                      t.includes(e._id)
                                                        ? t.filter((t) => t !== e._id)
                                                        : [...t, e._id]
                                                    ),
                                                  onDelete: F,
                                                },
                                                e._id
                                              )
                                            ),
                                    }),
                                  ],
                                }),
                        }),
                  }),
                }),
                (0, O.jsx)(Y.We, {
                  count: R,
                  page: k,
                  rowsPerPage: I,
                  onPageChange: (e, t) => {
                    P(t);
                  },
                  onRowsPerPageChange: (e) => {
                    P(0), L(parseInt(e.target.value, 10));
                  },
                }),
              ],
            }),
          ],
        });
      }
      var se = l(34535),
        ae = l(55263),
        oe = l(74050),
        re = l(77739),
        de = l(62098),
        ce = l(97352);
      const ue = (0, se.Ay)(ae.A)((e) => {
          let { theme: t } = e;
          return {
            height: 96,
            display: 'flex',
            justifyContent: 'space-between',
            padding: t.spacing(0, 1, 0, 3),
          };
        }),
        he = (0, se.Ay)(oe.A)((e) => {
          let { theme: t } = e;
          return {
            width: window.innerWidth <= 414 ? 240 : 340,
            transition: t.transitions.create(['box-shadow', 'width'], {
              easing: t.transitions.easing.easeInOut,
              duration: t.transitions.duration.shorter,
            }),
            ...(window.innerWidth <= 414
              ? {}
              : { '&.Mui-focused': { width: 340, boxShadow: t.customShadows.z8 } }),
            '& fieldset': {
              borderWidth: '1px !important',
              borderColor: `${(0, c.X4)(t.palette.grey[500], 0.32)} !important`,
            },
          };
        });
      function xe(e) {
        let {
          numSelected: t,
          onFilterName: l,
          setType: i,
          type: n,
          handleDelete: o,
          tabs: r,
          children: c,
        } = e;
        const x = (0, de.A)('sm', 'xs');
        return (0, O.jsxs)(ue, {
          sx: { ...(t > 0 && { color: 'primary.main', bgcolor: 'primary.lighter' }) },
          children: [
            r
              ? (0, O.jsx)(d.A, {
                  textColor: 'inherit',
                  indicatorColor: 'inherit',
                  value: null === n || void 0 === n ? void 0 : n.tab,
                  onChange: (e, t) => {
                    var l, n;
                    i({
                      tab: t,
                      label:
                        null === e ||
                        void 0 === e ||
                        null === (l = e.target) ||
                        void 0 === l ||
                        null === (n = l.innerText) ||
                        void 0 === n
                          ? void 0
                          : n.toLowerCase(),
                    });
                  },
                  'aria-label': 'icon position tabs example',
                  children:
                    null === r || void 0 === r
                      ? void 0
                      : r.map((e, t) =>
                          (0, O.jsx)(
                            u.A,
                            {
                              sx: {
                                borderBottom:
                                  (null === n || void 0 === n ? void 0 : n.tab) === e.tabId &&
                                  `1px solid ${ce.colors.green}`,
                                color:
                                  (null === n || void 0 === n ? void 0 : n.tab) === e.tabId
                                    ? ce.colors.green
                                    : ce.colors.primary,
                              },
                              icon: e.icon,
                              iconPosition: 'start',
                              label: e.label,
                            },
                            t
                          )
                        ),
                })
              : (0, O.jsx)(h.A, {
                  children: x
                    ? (0, O.jsx)(O.Fragment, {
                        children: (0, O.jsx)(he, {
                          size: 'small',
                          sx: { mr: 1, my: 1, width: 200 },
                          onChange: l,
                          placeholder: 'Search...',
                          startAdornment: (0, O.jsx)(K.A, {
                            position: 'start',
                            children: (0, O.jsx)(g.A, {
                              icon: 'eva:search-fill',
                              sx: { color: 'text.disabled', width: 20, height: 20 },
                            }),
                          }),
                        }),
                      })
                    : (0, O.jsx)(O.Fragment, {}),
                }),
            t > 0
              ? (0, O.jsxs)(O.Fragment, {
                  children: [
                    (0, O.jsxs)(a.A, {
                      component: 'div',
                      variant: 'subtitle1',
                      children: [t, ' selected'],
                    }),
                    (0, O.jsx)(s.A, {
                      direction: 'row',
                      children: (0, O.jsx)(re.A, {
                        title: 'Delete',
                        children:
                          o &&
                          (0, O.jsxs)(s.A, {
                            direction: 'row',
                            alignItems: 'center',
                            children: [
                              (0, O.jsx)(M.A, {
                                onClick: o,
                                children: (0, O.jsx)(g.A, { icon: 'eva:trash-2-fill' }),
                              }),
                              (0, O.jsx)(a.A, {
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
              : (0, O.jsx)(s.A, {
                  children: x
                    ? ''
                    : (0, O.jsx)(O.Fragment, {
                        children: (0, O.jsx)(he, {
                          size: 'small',
                          sx: { mr: 1, mt: 0 },
                          onChange: l,
                          placeholder: 'Search country',
                          startAdornment: (0, O.jsx)(K.A, {
                            position: 'start',
                            children: (0, O.jsx)(g.A, {
                              icon: 'eva:search-fill',
                              sx: { color: 'text.disabled', width: 20, height: 20 },
                            }),
                          }),
                        }),
                      }),
                }),
            c,
          ],
        });
      }
      var ge = l(36591);
      function pe(e) {
        let { row: t, selected: l, onDelete: n, loading: a } = e;
        const { country_code: o, currency: r, currency_symbol: d, flag_image: c, name: u } = t,
          [h, x] = (0, i.useState)(!1),
          [p, m] = (0, i.useState)(!1),
          v = () => {
            m(!1);
          };
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsxs)(B.A, {
              hover: !0,
              selected: l,
              children: [
                (0, O.jsx)($.A, {
                  align: 'left',
                  children:
                    c &&
                    c.url &&
                    (0, O.jsx)(ge.A, {
                      component: 'img',
                      src: c.url,
                      alt: `Flag of ${u}`,
                      style: { height: '50px', width: '50px' },
                    }),
                }),
                (0, O.jsx)($.A, { align: 'left', children: u }),
                (0, O.jsx)($.A, { align: 'left', children: r }),
                (0, O.jsx)($.A, { align: 'left', children: o }),
                (0, O.jsx)($.A, { align: 'left', children: d }),
                (0, O.jsx)($.A, {
                  children: (0, O.jsxs)(s.A, {
                    direction: 'row',
                    children: [
                      (0, O.jsx)(M.A, {
                        size: 'large',
                        color: 'inherit',
                        onClick: () => x(!0),
                        children: (0, O.jsx)(g.A, { icon: 'eva:edit-fill' }),
                      }),
                      (0, O.jsx)(M.A, {
                        size: 'large',
                        color: 'error',
                        onClick: () => {
                          m(!0);
                        },
                        children: (0, O.jsx)(g.A, { icon: 'eva:trash-2-outline' }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
            h && (0, O.jsx)(D, { open: h, setOpen: x, isUpdate: t }),
            p &&
              (0, O.jsx)(J.A, {
                open: p,
                setOpen: m,
                onConfirmClick: () => {
                  n(t._id, v);
                },
                title: `Delete ${u}?`,
                loading: a,
              }),
          ],
        });
      }
      const me = [
        { _id: 'flag_image', label: 'Flag image', alignRight: !1 },
        { _id: 'name', label: 'Name', alignRight: !1 },
        { _id: 'currency', label: 'Currency ', alignRight: !1 },
        { _id: 'country_code', label: 'Country code', alignRight: !1 },
        { _id: 'currency_symbol', label: 'Currency symbol', alignRight: !1 },
        { _id: '', label: 'Action', alignRight: !0 },
      ];
      function ve() {
        var e, t;
        const l = (0, j.wA)(),
          { loading: n, countryList: o } = (0, j.d4)((e) => ({
            loading: e.country.loading,
            countryList: e.country.country,
          })),
          [r, d] = (0, i.useState)({ tab: 0, label: 'courses' }),
          [c, u] = (0, i.useState)([]),
          [h, g] = (0, i.useState)(''),
          [p, m] = (0, i.useState)(0),
          [v, A] = (0, i.useState)(10),
          y = null === o || void 0 === o ? void 0 : o.total,
          b = sessionStorage.getItem('rowsPerPage_country');
        (0, i.useEffect)(() => {
          const e = { page: p + 1, search: h, dispatch: l, limit: b || v };
          l((0, P.Up)(e));
        }, [l, p, v, h, b]);
        const f = (e, t) => {
          const i = { dispatch: l, countryId: e, handleClose: t };
          l((0, P.mU)(i));
        };
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(x.t, { title: 'Region' }),
            (0, O.jsx)(s.A, {
              direction: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              display: 'flex',
              children: (0, O.jsx)(xe, {
                numSelected: c.length,
                filterName: h,
                onFilterName: (e) => {
                  m(0), g(e.target.value);
                },
                setType: d,
                type: r,
              }),
            }),
            (0, O.jsx)(q.A, {
              sx: { minWidth: 800 },
              children: (0, O.jsx)(z.A, {
                children: n
                  ? (0, O.jsx)(E.A, {
                      children: (0, O.jsx)(B.A, {
                        children: (0, O.jsx)($.A, {
                          align: 'center',
                          colSpan: 12,
                          sx: { py: 3 },
                          children: (0, O.jsx)(H.A, {
                            sx: { textAlign: 'center' },
                            children: (0, O.jsx)(V.A, { color: 'warning' }),
                          }),
                        }),
                      }),
                    })
                  : (0, O.jsx)(O.Fragment, {
                      children:
                        0 ===
                        (null === o || void 0 === o || null === (e = o.countries) || void 0 === e
                          ? void 0
                          : e.length)
                          ? (0, O.jsx)(E.A, {
                              children: (0, O.jsx)(B.A, {
                                children: (0, O.jsx)($.A, {
                                  align: 'center',
                                  colSpan: 12,
                                  sx: { py: 3 },
                                  children: (0, O.jsxs)(H.A, {
                                    sx: { textAlign: 'center' },
                                    children: [
                                      (0, O.jsx)(a.A, {
                                        variant: 'h6',
                                        paragraph: !0,
                                        children: 'No Country yet!',
                                      }),
                                      (0, O.jsxs)(a.A, {
                                        variant: 'body2',
                                        children: [
                                          'No results found \xa0',
                                          (0, O.jsx)('br', {}),
                                          ' Try checking for typos or using complete words.',
                                        ],
                                      }),
                                    ],
                                  }),
                                }),
                              }),
                            })
                          : (0, O.jsxs)(O.Fragment, {
                              children: [
                                (0, O.jsx)(Y.er, {
                                  headLabel: me,
                                  numSelected: c.length,
                                  onSelectAllClick: (e) => {
                                    if (e.target.checked) {
                                      var t;
                                      const e =
                                        null === o ||
                                        void 0 === o ||
                                        null === (t = o.list) ||
                                        void 0 === t
                                          ? void 0
                                          : t.map((e) => e._id);
                                      u(e);
                                    } else u([]);
                                  },
                                }),
                                (0, O.jsx)(E.A, {
                                  children:
                                    null === o ||
                                    void 0 === o ||
                                    null === (t = o.countries) ||
                                    void 0 === t
                                      ? void 0
                                      : t.map((e) =>
                                          (0, O.jsx)(
                                            pe,
                                            {
                                              row: e,
                                              selected: c.includes(e._id),
                                              onSelectRow: () =>
                                                u((t) =>
                                                  t.includes(e._id)
                                                    ? t.filter((t) => t !== e._id)
                                                    : [...t, e._id]
                                                ),
                                              onDelete: f,
                                              loading: n,
                                            },
                                            e._id
                                          )
                                        ),
                                }),
                              ],
                            }),
                    }),
              }),
            }),
            (0, O.jsx)(Y.We, {
              count: y,
              page: p,
              rowsPerPage: v,
              onPageChange: (e, t) => {
                m(t);
              },
              onRowsPerPageChange: (e) => {
                m(0), A(parseInt(e.target.value, 10));
              },
            }),
          ],
        });
      }
      function je(e) {
        var t;
        let { row: l, selected: n, onDelete: o } = e;
        const { state: r, name: d } = l;
        console.log('row district', l);
        const [c, u] = (0, i.useState)(!1),
          [h, x] = (0, i.useState)(!1);
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsxs)(B.A, {
              hover: !0,
              selected: n,
              children: [
                (0, O.jsx)($.A, { children: (0, O.jsx)(a.A, { variant: 'body2', children: d }) }),
                (0, O.jsx)($.A, {
                  children: (0, O.jsx)(a.A, {
                    variant: 'body2',
                    children: null === r || void 0 === r ? void 0 : r.name,
                  }),
                }),
                (0, O.jsx)($.A, {
                  align: 'left',
                  children:
                    null === r || void 0 === r || null === (t = r.country) || void 0 === t
                      ? void 0
                      : t.name,
                }),
                (0, O.jsxs)(s.A, {
                  direction: 'row',
                  children: [
                    (0, O.jsx)(M.A, {
                      size: 'large',
                      color: 'inherit',
                      onClick: () => u(!0),
                      children: (0, O.jsx)(g.A, { icon: 'eva:edit-fill' }),
                    }),
                    (0, O.jsx)(M.A, {
                      size: 'large',
                      color: 'error',
                      onClick: () => {
                        x(!0);
                      },
                      children: (0, O.jsx)(g.A, { icon: 'eva:trash-2-outline' }),
                    }),
                  ],
                }),
              ],
            }),
            c && (0, O.jsx)(T, { open: c, setOpen: u, isUpdate: l }),
            h &&
              (0, O.jsx)(J.A, {
                open: h,
                setOpen: x,
                onConfirmClick: () => {
                  x(!1), o(l._id);
                },
                title: `Delete ${d}?`,
              }),
          ],
        });
      }
      function Ae(e) {
        let {
          searchValue: t,
          setSelectedcountry: l,
          setSelectedState: n,
          selectedcountry: s,
          onSearch: a,
          setPage: o,
        } = e;
        const r = (0, j.wA)(),
          { countryList: d, stateList: c } = (0, j.d4)((e) => ({
            loading: e.partner.loading,
            countryList: e.country.country,
            stateList: e.state.stateList,
          })),
          [u, x] = (0, i.useState)(''),
          [p, m] = (0, i.useState)('');
        (0, i.useEffect)(() => {
          const e = { page: 1, search: u, dispatch: r, limit: 10 };
          r((0, P.Up)(e));
        }, [r, u]);
        const v = [
            { label: 'All', value: '' },
            ...(d.countries || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          A = (e) => {
            x(e.target.value);
          };
        (0, i.useEffect)(() => {
          const e = {
            page: 1,
            search: p,
            country: null === s || void 0 === s ? void 0 : s.value,
            dispatch: r,
            limit: 10,
          };
          r((0, I.Jd)(e));
        }, [r, null === s || void 0 === s ? void 0 : s.value, p]);
        const y = [
            { label: 'All', value: '' },
            ...(c.states || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.name,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          b = (e) => {
            m(e.target.value);
          };
        return (0, O.jsxs)(G.Ay, {
          container: !0,
          item: !0,
          spacing: 2,
          p: 2.5,
          children: [
            (0, O.jsx)(G.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, O.jsx)(_.A, {
                sx: { width: '100%' },
                size: 'small',
                placeholder: 'Search district',
                value: t,
                onChange: (e) => {
                  return (t = e.target.value), a(t), void o(0);
                  var t;
                },
                InputProps: {
                  startAdornment: (0, O.jsx)(K.A, {
                    position: 'start',
                    children: (0, O.jsx)(g.A, {
                      icon: 'eva:search-fill',
                      sx: { color: 'text.disabled', width: 20, height: 20 },
                    }),
                  }),
                },
              }),
            }),
            (0, O.jsx)(G.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, O.jsx)(w.A, {
                size: 'small',
                id: 'partnerType-select-demo',
                options: v,
                autoHighlight: !0,
                getOptionLabel: (e) => e.label,
                onChange: (e, t) => {
                  l(t || ''), o(0);
                },
                renderOption: (e, t) =>
                  (0, O.jsx)(h.A, {
                    component: 'li',
                    sx: { '& > img': { mr: 2, flexShrink: 0 } },
                    ...e,
                    children: t.label,
                  }),
                renderInput: (e) =>
                  (0, O.jsx)(_.A, {
                    ...e,
                    label: 'Country',
                    onChange: A,
                    inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                  }),
              }),
            }),
            (0, O.jsx)(G.Ay, {
              item: !0,
              md: 3,
              sm: 6,
              children: (0, O.jsx)(w.A, {
                size: 'small',
                id: 'partnerType-select-demo',
                options: y,
                autoHighlight: !0,
                getOptionLabel: (e) => e.label,
                onChange: (e, t) => {
                  n(t || ''), o(0);
                },
                renderOption: (e, t) =>
                  (0, O.jsx)(h.A, {
                    component: 'li',
                    sx: { '& > img': { mr: 2, flexShrink: 0 } },
                    ...e,
                    children: t.label,
                  }),
                renderInput: (e) =>
                  (0, O.jsx)(_.A, {
                    ...e,
                    label: 'State',
                    onChange: b,
                    inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                  }),
              }),
            }),
          ],
        });
      }
      const ye = [
        { _id: 'name', label: 'Name', alignRight: !1 },
        { _id: 'state', label: 'State', alignRight: !1 },
        { _id: 'country', label: 'Country ', alignRight: !1 },
        { _id: '', label: 'Action', alignRight: !0 },
      ];
      function be() {
        var e, t;
        const l = (0, j.wA)(),
          { loading: n, districtList: o } = (0, j.d4)((e) => ({
            loading: e.country.loading,
            districtList: e.district.district,
          })),
          [d, c] = (0, i.useState)({ tab: 0, label: 'courses' }),
          [u, h] = (0, i.useState)('asc'),
          [g, p] = (0, i.useState)(''),
          [m, v] = (0, i.useState)(''),
          [A, y] = (0, i.useState)('');
        console.log('selectedState', A);
        const [b, f] = (0, i.useState)([]),
          [S, C] = (0, i.useState)(''),
          [w, _] = (0, i.useState)(0),
          [k, P] = (0, i.useState)(5),
          I = null === o || void 0 === o ? void 0 : o.total,
          L = sessionStorage.getItem('rowsPerPage_district');
        (0, i.useEffect)(() => {
          const e = {
            page: w + 1,
            search: S,
            country: null === m || void 0 === m ? void 0 : m.value,
            state: null === A || void 0 === A ? void 0 : A.value,
            dispatch: l,
            limit: L || k,
          };
          l((0, N.If)(e));
        }, [l, w, k, S, L, m, null === A || void 0 === A ? void 0 : A.value]);
        const R = (e) => {
          console.log('id in page', e);
          const t = { dispatch: l, districtId: e };
          l((0, N.ae)(t));
        };
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(x.t, { title: 'Region' }),
            (0, O.jsxs)(r.A, {
              children: [
                (0, O.jsx)(s.A, {
                  direction: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  display: 'flex',
                  children: (0, O.jsx)(Ae, {
                    numSelected: b.length,
                    filterName: S,
                    onSearch: C,
                    selectedcountry: m,
                    setSelectedcountry: v,
                    setSelectedState: y,
                    setType: c,
                    setPage: _,
                    type: d,
                    heading: {
                      title: 'Country list',
                      subTitle: `Total ${null === o || void 0 === o ? void 0 : o.total} Country`,
                    },
                  }),
                }),
                (0, O.jsx)(q.A, {
                  sx: { minWidth: 800 },
                  children: (0, O.jsx)(z.A, {
                    children: n
                      ? (0, O.jsx)(E.A, {
                          children: (0, O.jsx)(B.A, {
                            children: (0, O.jsx)($.A, {
                              align: 'center',
                              colSpan: 12,
                              sx: { py: 3 },
                              children: (0, O.jsx)(H.A, {
                                sx: { textAlign: 'center' },
                                children: (0, O.jsx)(V.A, { color: 'warning' }),
                              }),
                            }),
                          }),
                        })
                      : (0, O.jsx)(O.Fragment, {
                          children:
                            0 ===
                            (null === o ||
                            void 0 === o ||
                            null === (e = o.districts) ||
                            void 0 === e
                              ? void 0
                              : e.length)
                              ? (0, O.jsx)(E.A, {
                                  children: (0, O.jsx)(B.A, {
                                    children: (0, O.jsx)($.A, {
                                      align: 'center',
                                      colSpan: 12,
                                      sx: { py: 3 },
                                      children: (0, O.jsxs)(H.A, {
                                        sx: { textAlign: 'center' },
                                        children: [
                                          (0, O.jsx)(a.A, {
                                            variant: 'h6',
                                            paragraph: !0,
                                            children: 'No Districts yet!',
                                          }),
                                          (0, O.jsxs)(a.A, {
                                            variant: 'body2',
                                            children: [
                                              'No results found \xa0',
                                              (0, O.jsx)('br', {}),
                                              ' Try checking for typos or using complete words.',
                                            ],
                                          }),
                                        ],
                                      }),
                                    }),
                                  }),
                                })
                              : (0, O.jsxs)(O.Fragment, {
                                  children: [
                                    (0, O.jsx)(Y.er, {
                                      order: u,
                                      orderBy: g,
                                      headLabel: ye,
                                      rowCount: I,
                                      onRequestSort: (e, t) => {
                                        h(g === t && 'asc' === u ? 'desc' : 'asc'), p(t);
                                      },
                                      numSelected: b.length,
                                      onSelectAllClick: (e) => {
                                        if (e.target.checked) {
                                          var t;
                                          const e =
                                            null === o ||
                                            void 0 === o ||
                                            null === (t = o.list) ||
                                            void 0 === t
                                              ? void 0
                                              : t.map((e) => e._id);
                                          f(e);
                                        } else f([]);
                                      },
                                    }),
                                    (0, O.jsx)(E.A, {
                                      children:
                                        null === o ||
                                        void 0 === o ||
                                        null === (t = o.districts) ||
                                        void 0 === t
                                          ? void 0
                                          : t.map((e) =>
                                              (0, O.jsx)(
                                                je,
                                                {
                                                  row: e,
                                                  selected: b.includes(e._id),
                                                  onSelectRow: () =>
                                                    f((t) =>
                                                      t.includes(e._id)
                                                        ? t.filter((t) => t !== e._id)
                                                        : [...t, e._id]
                                                    ),
                                                  onDelete: R,
                                                },
                                                e._id
                                              )
                                            ),
                                    }),
                                  ],
                                }),
                        }),
                  }),
                }),
                (0, O.jsx)(Y.We, {
                  count: I,
                  page: w,
                  rowsPerPage: k,
                  onPageChange: (e, t) => {
                    _(t);
                  },
                  onRowsPerPageChange: (e) => {
                    _(0), P(parseInt(e.target.value, 10));
                  },
                }),
              ],
            }),
          ],
        });
      }
      function fe() {
        const e = (0, n.u)(),
          [t, l] = (0, i.useState)('country'),
          [p, m] = (0, i.useState)(null),
          [v, j] = (0, i.useState)(null),
          A = () => {
            m(null), j(null);
          };
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(x.t, { title: 'Region' }),
            (0, O.jsxs)(s.A, {
              direction: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 5,
              children: [
                (0, O.jsx)(a.A, {
                  variant: 'h4',
                  gutterBottom: !0,
                  sx: { marginBottom: '0px' },
                  children: (() => {
                    switch (t) {
                      case 'country':
                        return 'Country';
                      case 'state':
                        return 'State';
                      case 'district':
                        return 'District';
                      case 'taluk':
                        return 'Taluk';
                      default:
                        return 'Region';
                    }
                  })(),
                }),
                (0, O.jsx)(o.A, {
                  onClick: () => {
                    m(t);
                  },
                  variant: 'contained',
                  startIcon: (0, O.jsx)(g.A, { icon: 'eva:plus-fill' }),
                  type: 'button',
                  children: (() => {
                    switch (t) {
                      case 'country':
                        return 'New Country';
                      case 'state':
                        return 'New State';
                      case 'district':
                        return 'New District';
                      case 'taluk':
                        return 'New Taluk';
                      default:
                        return 'New Region';
                    }
                  })(),
                }),
              ],
            }),
            (0, O.jsxs)(r.A, {
              children: [
                (0, O.jsx)(d.A, {
                  value: t,
                  onChange: (e, t) => {
                    l(t);
                  },
                  sx: {
                    pt: 2,
                    px: 2.5,
                    boxShadow: `inset 0 -2px 0 0 ${(0, c.X4)(e.palette.grey[500], 0.08)}`,
                  },
                  children: [
                    { label: 'Country', value: 'country' },
                    { label: 'State', value: 'state' },
                    { label: 'District', value: 'district' },
                    { label: 'Taluk', value: 'taluk' },
                  ].map((e) => (0, O.jsx)(u.A, { value: e.value, label: e.label }, e.value)),
                }),
                (0, O.jsxs)(h.A, {
                  children: [
                    'country' === t && (0, O.jsx)(ve, {}),
                    'state' === t && (0, O.jsx)(ee, {}),
                    'district' === t && (0, O.jsx)(be, {}),
                    'taluk' === t && (0, O.jsx)(ne, {}),
                  ],
                }),
              ],
            }),
            'country' === p && (0, O.jsx)(D, { open: !0, setOpen: A, isUpdate: v }),
            'state' === p && (0, O.jsx)(R, { open: !0, setOpen: A, isUpdate: v }),
            'district' === p && (0, O.jsx)(T, { open: !0, setOpen: A, isUpdate: v }),
            'taluk' === p && (0, O.jsx)(F, { open: !0, setOpen: A, isUpdate: v }),
          ],
        });
      }
    },
    50402: (e, t, l) => {
      l.d(t, { A: () => c });
      l(65043);
      var i = l(38246),
        n = l(83462),
        s = l(4219),
        a = l(35316),
        o = l(29347),
        r = l(49633),
        d = l(70579);
      function c(e) {
        let {
          open: t,
          setOpen: l,
          onClose: c,
          content: u,
          onConfirmClick: h,
          title: x,
          loading: g,
        } = e;
        return (0, d.jsxs)(n.A, {
          open: t,
          onClose: c,
          'aria-labelledby': 'confirm-dialog-title',
          maxWidth: 'sm',
          fullWidth: !0,
          children: [
            (0, d.jsx)(s.A, { id: 'confirm-dialog-title', children: x || 'Confirm Action' }),
            (0, d.jsx)(a.A, { children: u || 'Are you sure you want to proceed' }),
            (0, d.jsxs)(o.A, {
              children: [
                (0, d.jsx)(r.A, { onClick: c, children: 'Cancel' }),
                (0, d.jsx)(i.A, {
                  loading: g,
                  onClick: h,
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
//# sourceMappingURL=1769.e7e2e6c1.chunk.js.map
