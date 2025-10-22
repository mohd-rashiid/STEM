'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [1108],
  {
    74119: (e, l, i) => {
      i.d(l, { h: () => A });
      var o = i(65043),
        t = i(79456),
        n = i(33155),
        s = i(63471),
        r = i(94496),
        d = i(74600),
        a = i(49633),
        c = i(97334),
        u = i(26487),
        p = i(96446),
        v = i(71716),
        x = i(94289),
        h = i(75869),
        m = i(13909),
        g = i(77105),
        j = i(69039),
        b = i(70579);
      const A = (e) => {
        let {
          title: l,
          uploadUrl: i,
          deleteUrl: A,
          setImagesPreview: f,
          imagesPreview: w,
          isMultiple: y,
          theme: C,
          onChangeUpdate: S,
          isUpdate: _,
          width: M,
        } = e;
        const P = (0, t.wA)(),
          k = A || '/file/admin/delete',
          [D, I] = (0, o.useState)(''),
          [F, R] = (0, o.useState)({ status: !1, id: '' });
        console.log(F);
        const [z, L] = (0, o.useState)(!1);
        console.log(C);
        const T = (e) => {
            var l;
            L(!0);
            const i = e,
              { size: o, sizeInKb: t } = (function (e) {
                const l = parseInt(Math.floor(Math.log(e) / Math.log(1024)), 10);
                return 0 === e
                  ? '0 Byte'
                  : {
                      size: `${Math.round(e / 1024 ** l, 2)} ${['Bytes', 'KB', 'MB', 'GB', 'TB'][l]}`,
                      sizeInKb: Math.round(e / 1024),
                    };
              })(null === (l = i[0]) || void 0 === l ? void 0 : l.size);
            t >= 4096 ? I(`${o} file size is too large - Max Limit 4MB`) : (I(''), E(i)), L(!1);
          },
          E = (e) => {
            e.forEach((e) => {
              const l = new FileReader();
              (l.onload = async () => {
                if (2 === l.readyState)
                  try {
                    L(!0);
                    const e = await (0, m.bE)('/file/admin/upload', { file: l.result });
                    e &&
                      (f([...w, e]),
                      P((0, j.P)({ type: 'success', message: 'Uploaded SuccessFully' })),
                      L(!1));
                  } catch (e) {
                    L(!1), P((0, j.P)({ type: 'error', message: 'Upload Fail' }));
                  }
              }),
                l.readAsDataURL(e);
            });
          },
          { getRootProps: B, getInputProps: U } = (0, n.VB)({ multiple: !1, onDrop: T }),
          O = async (e) => {
            try {
              R({ status: !0, id: e });
              const l = await (0, m.bE)(k, { public_id: e });
              'ok' === (null === l || void 0 === l ? void 0 : l.result) ||
              'not found' === (null === l || void 0 === l ? void 0 : l.result) ||
              'File deleted successfully' === (null === l || void 0 === l ? void 0 : l.message)
                ? (f(null === w || void 0 === w ? void 0 : w.filter((l) => l.public_id !== e)),
                  P((0, j.P)({ type: 'success', message: 'File removed' })))
                : P((0, j.P)({ type: 'error', message: 'File delete fail, try again' })),
                R({ status: !1, id: e }),
                _ && S && S(e, 'remove');
            } catch (l) {
              R({ status: !1, id: e }),
                P((0, j.P)({ type: 'error', message: 'File delete fail, try again' }));
            }
          };
        return (0, b.jsxs)('div', {
          children: [
            !y && (null === w || void 0 === w ? void 0 : w.length) >= 1
              ? ''
              : (0, b.jsxs)(b.Fragment, {
                  children: [
                    'standard' === (null === C || void 0 === C ? void 0 : C.type) &&
                      (0, b.jsx)(g.BF, {
                        handleRemoveImage: () => {
                          var e;
                          return O(null === (e = w[0]) || void 0 === e ? void 0 : e.public_id);
                        },
                        imagesPreview: w,
                        name: '',
                        maxSize: 4194304,
                        onDrop: (e) => {
                          T(e), null === C || void 0 === C || C.handleDrop(e);
                        },
                        helperText: (0, b.jsxs)(r.A, {
                          variant: 'caption',
                          sx: {
                            mt: 3,
                            mx: 'auto',
                            display: 'block',
                            textAlign: 'center',
                            color: 'text.disabled',
                          },
                          children: [
                            'Allowed *.jpeg, *.jpg, *.png, *.gif',
                            (0, b.jsx)('br', {}),
                            ' max size of ',
                            (0, x.tm)(4194304),
                          ],
                        }),
                      }),
                    'basic' === (null === C || void 0 === C ? void 0 : C.type) &&
                      (0, b.jsxs)('div', {
                        ...B(),
                        children: [
                          (0, b.jsx)('input', { ...U() }),
                          (0, b.jsxs)(d.A, {
                            flexDirection: 'row',
                            alignItems: 'center',
                            children: [
                              (0, b.jsxs)(a.A, {
                                variant: 'outlined',
                                color: 'inherit',
                                sx: { color: 'gray', width: M || '200px' },
                                children: [
                                  l || 'Select File',
                                  ' ',
                                  z && (0, b.jsx)(c.A, { size: 14, sx: { mx: 1 } }),
                                ],
                              }),
                              D &&
                                (0, b.jsx)(u.A, {
                                  sx: { mx: 1 },
                                  label: D,
                                  color: 'error',
                                  variant: 'outlined',
                                }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
            'basic' === (null === C || void 0 === C ? void 0 : C.type) &&
              (null === w || void 0 === w ? void 0 : w.length) >= 1 &&
              (0, b.jsx)(d.A, {
                flexDirection: 'column',
                children:
                  null === w || void 0 === w
                    ? void 0
                    : w.map((e, l) =>
                        (0, b.jsxs)(
                          d.A,
                          {
                            sx: {
                              mt: 3,
                              width: '100%',
                              backgroundColor: 'ThreeDFace',
                              borderRadius: 1,
                              p: 1,
                            },
                            direction: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            mr: 2,
                            children: [
                              (0, b.jsxs)(d.A, {
                                direction: 'row',
                                alignItems: 'center',
                                children: [
                                  (0, b.jsx)('img', {
                                    alt: null === e || void 0 === e ? void 0 : e.public_id,
                                    src: h,
                                    style: {
                                      width: '80px',
                                      height: '60px',
                                      objectFit: 'contain',
                                      filter:
                                        null !== F &&
                                        void 0 !== F &&
                                        F.status &&
                                        (null === F || void 0 === F ? void 0 : F.id) ===
                                          (null === e || void 0 === e ? void 0 : e.public_id)
                                          ? 'grayscale(1)'
                                          : 'none',
                                    },
                                  }),
                                  (0, b.jsx)(p.A, {
                                    sx: { display: 'flex', flexWrap: 'wrap', width: '30px' },
                                    children: (0, b.jsx)(r.A, {
                                      sx: { fontSize: '12px' },
                                      children: null === e || void 0 === e ? void 0 : e.url,
                                    }),
                                  }),
                                ],
                              }),
                              null !== F &&
                              void 0 !== F &&
                              F.status &&
                              (null === F || void 0 === F ? void 0 : F.id) ===
                                (null === e || void 0 === e ? void 0 : e.public_id)
                                ? (0, b.jsx)(c.A, { size: 14, sx: { mx: 1 } })
                                : (0, b.jsx)(v.A, {
                                    onClick: () =>
                                      O(null === e || void 0 === e ? void 0 : e.public_id),
                                    color: 'error',
                                    sx: { width: 30, height: 30, mx: 1 },
                                    children: (0, b.jsx)(s.A, { fontSize: 'small' }),
                                  }),
                            ],
                          },
                          l
                        )
                      ),
              }),
          ],
        });
      };
      A.defaultProps = { theme: { type: 'basic' } };
    },
    91108: (e, l, i) => {
      i.r(l), i.d(l, { default: () => he });
      var o = i(53536),
        t = i(62378),
        n = i(84575),
        s = i(79456),
        r = i(65043),
        d = i(12110),
        a = i(71806),
        c = i(74600),
        u = i(49633),
        p = i(77739),
        v = i(19252),
        x = i(73460),
        h = i(71716),
        m = i(79650),
        g = i(36631),
        j = i(68738),
        b = i(39652),
        A = i(8555),
        f = i(97334),
        w = i(67132),
        y = i(22590),
        C = i(59229),
        S = i(13877),
        _ = i(30743),
        M = i(75618),
        P = i(35451),
        k = i(77804),
        D = i(69600),
        I = i(94857),
        F = i(70074),
        R = i(29070),
        z = i(83858),
        L = i(7805),
        T = i(39336),
        E = i(94814),
        B = i(94496),
        U = i(9109),
        O = i(5201),
        V = i(86994),
        W = i(40846),
        $ = i(70579);
      function q(e) {
        var l, i, o, t, n;
        let {
          row: r,
          selected: d,
          onSelectRow: a,
          onViewRow: c,
          onEditRow: v,
          onDeleteRow: x,
          loading: m,
          colSpan: g,
          handleEditClick: A,
          index: f,
          page: w,
          rowsPerPage: y,
        } = e;
        const { title: _, description: M, lab_model: D, _id: I, pdf_url: R, video_url: z } = r,
          L = (0, s.wA)(),
          q = (0, C.C)(),
          H = (0, W.f)(),
          { role: Y } = (0, S.B)();
        return (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsxs)(j.A, {
              hover: !0,
              selected: d,
              children: [
                (0, $.jsx)(b.A, {
                  children: (0, $.jsx)(B.A, {
                    sx: { textTransform: 'capitalize', marginLeft: '5px' },
                    variant: 'caption',
                    children: (w - 1) * y + f + 1,
                  }),
                }),
                (0, $.jsx)(b.A, { children: _ }),
                (0, $.jsx)(b.A, {
                  align: 'left',
                  children: (0, $.jsx)(B.A, {
                    sx: { textTransform: 'capitalize' },
                    variant: 'caption',
                    children: null === D || void 0 === D ? void 0 : D.title,
                  }),
                }),
                (0, $.jsx)(b.A, {
                  align: 'start',
                  sx: { maxWidth: 400 },
                  children: (0, $.jsx)(V.A, { line: 4, variant: 'caption', children: M }),
                }),
                (0, $.jsxs)(b.A, {
                  children: [
                    (null === R || void 0 === R || null === (l = R[0]) || void 0 === l
                      ? void 0
                      : l._id) &&
                      (0, $.jsx)(p.A, {
                        title: 'PDF available, view pdf',
                        children: (0, $.jsx)('a', {
                          href:
                            null === R || void 0 === R || null === (i = R[0]) || void 0 === i
                              ? void 0
                              : i.url,
                          target: '_blank',
                          rel: 'noreferrer',
                          download:
                            null === R || void 0 === R || null === (o = R[0]) || void 0 === o
                              ? void 0
                              : o.url,
                          children: (0, $.jsx)(O.A, {
                            sx: { mr: 1.5, cursor: 'pointer' },
                            fontSize: 'medium',
                            color: 'warning',
                          }),
                        }),
                      }),
                    (null === z || void 0 === z || null === (t = z[0]) || void 0 === t
                      ? void 0
                      : t._id) &&
                      (0, $.jsx)(p.A, {
                        title: 'Video available',
                        children: (0, $.jsx)('a', {
                          href:
                            null === z || void 0 === z || null === (n = z[0]) || void 0 === n
                              ? void 0
                              : n.url,
                          target: '_blank',
                          rel: 'noreferrer',
                          children: (0, $.jsx)(U.A, {
                            sx: { cursor: 'pointer' },
                            fontSize: 'medium',
                            color: 'error',
                          }),
                        }),
                      }),
                  ],
                }),
                'super_admin' === Y &&
                  (0, $.jsx)(b.A, {
                    align: 'right',
                    sx: { px: 1 },
                    children: (0, $.jsx)(h.A, {
                      color: H.open ? 'inherit' : 'default',
                      onClick: H.onOpen,
                      children: (0, $.jsx)(k.A, { icon: 'eva:more-vertical-fill' }),
                    }),
                  }),
              ],
            }),
            (0, $.jsxs)(W.A, {
              open: H.open,
              onClose: H.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: [
                (0, $.jsxs)(E.A, {
                  onClick: () => A(r),
                  children: [(0, $.jsx)(k.A, { icon: 'solar:pen-bold' }), 'Edit'],
                }),
                (0, $.jsx)(T.A, { sx: { borderStyle: 'dashed' } }),
                (0, $.jsxs)(E.A, {
                  onClick: () => {
                    q.onTrue(), H.onClose();
                  },
                  sx: { color: 'error.main' },
                  children: [(0, $.jsx)(k.A, { icon: 'solar:trash-bin-trash-bold' }), 'Delete'],
                }),
              ],
            }),
            (0, $.jsx)(F.T, {
              open: q.value,
              onClose: q.onFalse,
              title: 'Delete',
              content: `Are you sure want to delete '${_}' ?`,
              action: (0, $.jsx)(u.A, {
                variant: 'contained',
                color: 'error',
                onClick: () =>
                  ((e) => {
                    const l = { supportMaterialId: e, dispatch: L };
                    L((0, P.Ws)(l)), q.onFalse();
                  })(I),
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      var H = i(80899),
        Y = i(24858),
        N = i(18403),
        G = i(38246),
        K = i(26240),
        J = i(30344),
        Q = i(45376),
        X = i(96446),
        Z = i(67784),
        ee = i(83462),
        le = i(4219),
        ie = i(35316),
        oe = i(73329),
        te = i(77105),
        ne = i(74119),
        se = i(50147);
      function re(e) {
        let { message: l, onClose: i } = e;
        return (0, $.jsxs)(ee.A, {
          open: !!l,
          onClose: i,
          children: [
            (0, $.jsx)(le.A, {
              color: 'green',
              sx: { mb: 0, pb: 0 },
              children: 'Your registration has been successfully completed',
            }),
            (0, $.jsxs)(le.A, {
              color: 'GrayText',
              variant: 'body2',
              children: [
                (0, $.jsx)(B.A, { variant: 'subtitle2', sx: { color: se.A[700] } }),
                'By using this link, you can create a password. Once you have both the email and password, you will be able to login to your dashboard.',
              ],
            }),
            (0, $.jsxs)(ie.A, {
              children: [
                (0, $.jsx)(B.A, { children: l }),
                (0, $.jsx)(u.A, {
                  onClick: i,
                  color: 'primary',
                  variant: 'contained',
                  children: 'Close',
                }),
              ],
            }),
          ],
        });
      }
      function de(e) {
        let { open: l, setOpen: i, isUpdate: o, setOpenSupportMaterialId: t } = e;
        const n = (0, K.A)(),
          d = (0, J.A)(n.breakpoints.down('md')),
          a = () => {
            i(!1), t({});
          },
          u = (0, s.wA)(),
          { loading: p, labModelList: v } = (0, s.d4)((e) => ({
            loading: e.country.loading,
            error: e.country.error,
            stateList: e.address.state,
            labModelList: e.labModel.labModel,
          })),
          [x, h] = (0, r.useState)([]),
          [m, g] = (0, r.useState)(''),
          [j, b] = (0, r.useState)(''),
          [A, f] = (0, r.useState)(''),
          w = (0, r.useMemo)(() => {
            var e, l;
            return {
              label:
                (null === o || void 0 === o || null === (e = o.lab_model) || void 0 === e
                  ? void 0
                  : e.title) || '',
              value:
                (null === o || void 0 === o || null === (l = o.lab_model) || void 0 === l
                  ? void 0
                  : l._id) || '',
            };
          }, [o]);
        console.log('image :', x);
        const y = H.Ik().shape({
            lab_model: H.Ik(),
            title: H.Yj().required('Title is required'),
            description: H.Yj(),
            video_url: H.Yj(),
          }),
          C = (0, r.useMemo)(
            () =>
              null !== o && void 0 !== o && o._id
                ? {
                    title: (null === o || void 0 === o ? void 0 : o.title) || '',
                    description: (null === o || void 0 === o ? void 0 : o.description) || '',
                    video_url:
                      null !== o && void 0 !== o && o.video_url && o.video_url.length > 0
                        ? o.video_url[0].url
                        : '',
                    lab_model: w || {},
                  }
                : { lab_model: {}, title: '', description: '', pdf_url: '', video_url: '' },
            [
              null === o || void 0 === o ? void 0 : o._id,
              null === o || void 0 === o ? void 0 : o.title,
              null === o || void 0 === o ? void 0 : o.description,
              null === o || void 0 === o ? void 0 : o.video_url,
              w,
            ]
          );
        console.log(o),
          (0, r.useEffect)(() => {
            var e;
            null !== o && void 0 !== o && o._id
              ? (g(
                  null === o || void 0 === o || null === (e = o.lab_model) || void 0 === e
                    ? void 0
                    : e._id
                ),
                h(o.pdf_url || []))
              : g('');
          }, [o]);
        const S = (0, Y.mN)({ resolver: (0, N.t)(y), defaultValues: C }),
          {
            reset: _,
            handleSubmit: M,
            formState: { isSubmitting: k, errors: D },
          } = S;
        console.log(D);
        const I = () => {
            _(C);
          },
          F = M(async (e) => {
            const l = [];
            e.video_url && l.push({ url: e.video_url });
            const i = { ...e, video_url: l, lab_model: m, pdf_url: x },
              t = { state: i, dispatch: u, handleClose: a, handleClear: I },
              n = {
                state: i,
                supportMaterialId: null === o || void 0 === o ? void 0 : o._id,
                dispatch: u,
                handleClose: a,
                handleClear: I,
              };
            null !== o && void 0 !== o && o._id ? u((0, P.ec)(n)) : u((0, P.jJ)(t)), a(), I();
          });
        (0, r.useEffect)(() => {
          _({});
        }, [_]),
          (0, r.useEffect)(() => {
            const e = { page: 1, search: j, dispatch: u, limit: 10, school: '' };
            u((0, oe.mf)(e));
          }, [u, j]);
        const R = (e) => {
            b(e.target.value);
          },
          z = [
            ...((null === v || void 0 === v ? void 0 : v.labModels) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          L = (0, $.jsxs)(c.A, {
            spacing: 3,
            sx: { p: 1, px: 0 },
            children: [
              (0, $.jsx)(c.A, {
                spacing: 1.5,
                children: (0, $.jsx)(te.o3, {
                  name: 'title',
                  required: !0,
                  label: 'Title',
                  type: 'text',
                  placeholder: 'Title',
                }),
              }),
              (0, $.jsx)(c.A, {
                children: (0, $.jsx)(Q.A, {
                  id: 'model-select-demo',
                  sx: { width: '100%' },
                  options: z,
                  autoHighlight: !0,
                  getOptionLabel: (e) => e.label,
                  defaultValue: w,
                  isOptionEqualToValue: (e, l) => e.value === l.value,
                  onChange: (e, l) => {
                    g((null === l || void 0 === l ? void 0 : l.value) || '');
                  },
                  renderOption: (e, l) =>
                    (0, $.jsx)(X.A, {
                      component: 'li',
                      sx: { '& > img': { mr: 2, flexShrink: 0 } },
                      ...e,
                      children: l.label,
                    }),
                  renderInput: (e) =>
                    (0, $.jsx)(Z.A, {
                      ...e,
                      label: 'Lab model',
                      required: !0,
                      onChange: R,
                      inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                    }),
                }),
              }),
              (0, $.jsx)(c.A, {
                spacing: 1.5,
                children: (0, $.jsx)(te.o3, {
                  name: 'description',
                  type: 'text',
                  placeholder: 'Description',
                  label: 'Description',
                  multiline: !0,
                }),
              }),
              (0, $.jsx)(c.A, {
                lg: 3,
                sx: { width: '100%' },
                children: (0, $.jsx)(te.o3, {
                  name: 'video_url',
                  type: 'text',
                  placeholder: 'YT Video Id',
                  label: 'YT Video Id',
                }),
              }),
              (0, $.jsx)(c.A, {
                lg: 3,
                sx: { width: '100%' },
                children: (0, $.jsx)(ne.h, {
                  uploadUrl: '/stemxpert',
                  setImagesPreview: h,
                  imagesPreview: x,
                  title: 'Upload Pdf',
                  isMultiple: !0,
                  imageSize: 4,
                }),
              }),
              (0, $.jsx)(c.A, {
                sx: { marginBottom: '1rem', alignItems: 'center' },
                children: (0, $.jsx)(G.A, {
                  type: 'submit',
                  variant: 'contained',
                  size: 'medium',
                  loading: k || p,
                  sx: { color: 'white', marginLeft: 'auto' },
                  color: 'warning',
                  children: 'Submit Form',
                }),
              }),
            ],
          });
        return (0, $.jsxs)('div', {
          children: [
            (0, $.jsxs)(ee.A, {
              fullScreen: d,
              open: l,
              onClose: a,
              'aria-labelledby': 'responsive-dialog-title',
              children: [
                (0, $.jsx)(le.A, {
                  id: 'responsive-dialog-title',
                  children:
                    null !== o && void 0 !== o && o._id
                      ? 'Update Support Material'
                      : 'Create Support Material',
                }),
                (0, $.jsx)(ie.A, {
                  sx: { minWidth: '450px' },
                  children: (0, $.jsx)(te.Ay, { methods: S, onSubmit: F, children: L }),
                }),
              ],
            }),
            (0, $.jsx)(re, {
              message: A,
              onClose: () => {
                f('');
              },
            }),
          ],
        });
      }
      var ae = i(51787);
      function ce(e) {
        let { onFilters: l, isSearchAvailable: i, setSelectedLabModel: o } = e;
        const t = (0, W.f)(),
          [n, d] = (0, r.useState)(''),
          a = (0, s.wA)(),
          { labModelList: u } = (0, s.d4)((e) => ({ labModelList: e.labModel.labModel })),
          { role: p } = (0, S.B)(),
          v = (0, r.useCallback)(
            (e) => {
              l('name', e.target.value);
            },
            [l]
          ),
          x = [
            { label: 'All', value: '' },
            ...((null === u || void 0 === u ? void 0 : u.labModels) || []).map((e) => ({
              label: null === e || void 0 === e ? void 0 : e.title,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ],
          h = (e) => {
            d(e.target.value);
          };
        return (
          (0, r.useEffect)(() => {
            const e = { page: 1, search: n, dispatch: a, limit: 10, school: '' };
            a((0, oe.mf)(e));
          }, [a, n]),
          (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsxs)(c.A, {
                spacing: 2,
                alignItems: { xs: 'flex-end', md: 'center' },
                justifyContent: 'end',
                direction: { xs: 'column', md: 'row' },
                sx: { p: 2.5, pr: { xs: 2.5, md: 1 } },
                children: [
                  i &&
                    (0, $.jsx)(c.A, {
                      direction: 'row',
                      alignItems: 'center',
                      spacing: 2,
                      flexGrow: 1,
                      sx: { width: '100%' },
                      lg: 6,
                      children: (0, $.jsx)(Z.A, {
                        fullWidth: !0,
                        className: 'small-select',
                        onChange: v,
                        placeholder: 'Search Support Material',
                        InputProps: {
                          startAdornment: (0, $.jsx)(ae.A, {
                            position: 'start',
                            children: (0, $.jsx)(k.A, {
                              icon: 'eva:search-fill',
                              sx: { color: 'text.disabled' },
                            }),
                          }),
                        },
                      }),
                    }),
                  'super_admin' === p &&
                    (0, $.jsx)(c.A, {
                      lg: 3,
                      children: (0, $.jsx)(Q.A, {
                        id: 'support-material-select-demo',
                        sx: { width: 300 },
                        options: x,
                        autoHighlight: !0,
                        size: 'small',
                        className: 'small-select',
                        getOptionLabel: (e) => e.label,
                        onChange: (e, l) => {
                          o(l || '');
                        },
                        renderOption: (e, l) =>
                          (0, $.jsx)(X.A, {
                            component: 'li',
                            sx: { '& > img': { mr: 2, flexShrink: 0 } },
                            ...e,
                            children: l.label,
                          }),
                        renderInput: (e) =>
                          (0, $.jsx)(Z.A, {
                            ...e,
                            label: 'Lab Model',
                            onChange: h,
                            inputProps: { ...e.inputProps, autoComplete: 'new-password' },
                          }),
                      }),
                    }),
                ],
              }),
              (0, $.jsxs)(W.A, {
                open: t.open,
                onClose: t.onClose,
                arrow: 'right-top',
                sx: { width: 140 },
                children: [
                  (0, $.jsxs)(E.A, {
                    onClick: () => {
                      t.onClose();
                    },
                    children: [
                      (0, $.jsx)(k.A, { icon: 'solar:printer-minimalistic-bold' }),
                      'Print',
                    ],
                  }),
                  (0, $.jsxs)(E.A, {
                    onClick: () => {
                      t.onClose();
                    },
                    children: [(0, $.jsx)(k.A, { icon: 'solar:import-bold' }), 'Import'],
                  }),
                  (0, $.jsxs)(E.A, {
                    onClick: () => {
                      t.onClose();
                    },
                    children: [(0, $.jsx)(k.A, { icon: 'solar:export-bold' }), 'Export'],
                  }),
                ],
              }),
            ],
          })
        );
      }
      var ue = i(26487),
        pe = i(67902);
      function ve(e) {
        let { filters: l, onFilters: i, onResetFilters: o, results: t, ...n } = e;
        const s = (e) => {
          i(e);
        };
        return (0, $.jsxs)(c.A, {
          spacing: 1.5,
          ...n,
          children: [
            (0, $.jsxs)(X.A, {
              sx: { typography: 'body2' },
              children: [
                (0, $.jsx)('strong', { children: t }),
                (0, $.jsx)(X.A, {
                  component: 'span',
                  sx: { color: 'text.secondary', ml: 0.25 },
                  children: 'results found',
                }),
              ],
            }),
            (0, $.jsxs)(c.A, {
              flexGrow: 1,
              spacing: 1,
              direction: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              children: [
                null === l || void 0 === l
                  ? void 0
                  : l.map((e, l) => {
                      var i, o, t, n;
                      return (0, $.jsxs)($.Fragment, {
                        children: [
                          (0, $.jsx)($.Fragment, {
                            children:
                              'string' === typeof e.value &&
                              (0, $.jsx)(
                                xe,
                                {
                                  label: `${null === e || void 0 === e ? void 0 : e.title}:`,
                                  children: (0, $.jsx)(ue.A, {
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
                            (null === (i = e.value) || void 0 === i ? void 0 : i.from) &&
                            (null === (o = e.value) || void 0 === o ? void 0 : o.to) &&
                            (0, $.jsx)(
                              xe,
                              {
                                label: `${e.title}:`,
                                children: (0, $.jsx)(ue.A, {
                                  size: 'small',
                                  sx: { textTransform: 'capitalize' },
                                  label: (0, pe.fT)(
                                    null === (t = e.value) || void 0 === t ? void 0 : t.from,
                                    null === (n = e.value) || void 0 === n ? void 0 : n.to
                                  ),
                                  onDelete: () => s(null === e || void 0 === e ? void 0 : e.title),
                                }),
                              },
                              l
                            ),
                        ],
                      });
                    }),
                (0, $.jsx)(u.A, {
                  color: 'error',
                  onClick: () => o('Reset'),
                  startIcon: (0, $.jsx)(k.A, { icon: 'solar:trash-bin-trash-bold' }),
                  children: 'Clear',
                }),
              ],
            }),
          ],
        });
      }
      function xe(e) {
        let { label: l, children: i, sx: o, ...t } = e;
        return (0, $.jsxs)(c.A, {
          component: A.A,
          variant: 'outlined',
          spacing: 1,
          direction: 'row',
          sx: { p: 1, borderRadius: 1, overflow: 'hidden', borderStyle: 'dashed', ...o },
          ...t,
          children: [
            (0, $.jsx)(X.A, { component: 'span', sx: { typography: 'subtitle2' }, children: l }),
            (0, $.jsx)(c.A, { spacing: 1, direction: 'row', flexWrap: 'wrap', children: i }),
          ],
        });
      }
      function he() {
        var e, l, i;
        const { enqueueSnackbar: T } = (0, I.dh)(),
          E = (0, s.wA)(),
          B = (0, n.u)(),
          U = (0, R.Mp)(),
          O = (0, w.rd)(),
          V = (0, L.K2)({ defaultOrderBy: 'createdAt' }),
          W = (0, C.C)(),
          [H, Y] = (0, r.useState)(''),
          { role: N } = (0, S.B)(),
          {
            loading: G,
            supportMaterialList: K,
            ExcelData: J,
          } = (0, s.d4)((e) => ({
            loading: e.supportMaterial.loading,
            supportMaterialList: e.supportMaterial.supportMaterial,
            ExcelData: e.excel.ExcelData,
          }));
        console.log(N, B), console.log(K);
        const Q = 'admin-supportMaterial',
          X = sessionStorage.getItem(`rowsPerPage_${Q}`),
          [Z, ee] = (0, r.useState)(!1),
          [le, ie] = (0, r.useState)({}),
          [oe, te] = (0, r.useState)(),
          [ne, se] = (0, r.useState)([]),
          re = null === K || void 0 === K ? void 0 : K.total,
          ae = [
            { id: '', label: 'No.' },
            { id: 'title', label: 'Title' },
            { id: 'lab_model', label: 'Lab Model' },
            { id: 'description', label: 'Description' },
            { id: 'material', label: 'Material' },
            { id: '' },
          ];
        (0, r.useEffect)(() => {
          const e = {
            page: V.page + 1,
            search: oe || '',
            limit: X || V.rowsPerPage,
            lab_model: null === H || void 0 === H ? void 0 : H.value,
            dispatch: E,
          };
          E((0, P.Q3)(e));
        }, [E, oe, V.page, V.rowsPerPage, null === H || void 0 === H ? void 0 : H.value, X]),
          (0, r.useEffect)(() => {
            se(null === K || void 0 === K ? void 0 : K.supportMaterials);
          }, [K]);
        const ue = [],
          pe =
            (null !== ne && void 0 !== ne && ne.length,
            !(null !== ne && void 0 !== ne && ne.length)),
          xe = (0, r.useCallback)(
            (e) => {
              const l = null === ne || void 0 === ne ? void 0 : ne.filter((l) => l.id !== e);
              T('Delete success!'),
                se(l),
                V.onUpdatePageDeleteRow(null === ue || void 0 === ue ? void 0 : ue.length);
            },
            [null === ue || void 0 === ue ? void 0 : ue.length, T, V, ne]
          ),
          he = (0, r.useCallback)(
            (e) => {
              O.push(y.f.dashboard.invoice.edit(e));
            },
            [O]
          ),
          me = (0, r.useCallback)(
            (e) => {
              O.push(y.f.dashboard.invoice.details(e));
            },
            [O]
          ),
          ge = (e) => {
            e && ie(e), ee(!0);
          },
          je = (e) => {
            switch (e) {
              case 'Status':
              default:
                break;
              case 'Lab Model':
              case 'Reset':
                Y();
            }
          };
        (0, r.useEffect)(() => {
          const e = {
            module_type: 'support_material',
            sort: '',
            date: '',
            search: oe || '',
            partner: '',
            partner_type: '',
            lab_model: null === H || void 0 === H ? void 0 : H.value,
            status: '',
            type: '',
            country: '',
            school: '',
            dispatch: E,
          };
          E((0, M.yC)(e));
        }, [E, oe, null === H || void 0 === H ? void 0 : H.value]);
        const be = (0, o.map)(null === J || void 0 === J ? void 0 : J.supportMaterials, (e, l) => {
          var i;
          return {
            ...e,
            sl: l,
            title: null === e || void 0 === e ? void 0 : e.title,
            description: null === e || void 0 === e ? void 0 : e.description,
            lab_model:
              null === e || void 0 === e || null === (i = e.lab_model) || void 0 === i
                ? void 0
                : i.title,
          };
        });
        return (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(_.t, { title: 'School Material' }),
            Z &&
              (0, $.jsx)(de, { isUpdate: le, setOpenSupportMaterialId: ie, setOpen: ee, open: Z }),
            (0, $.jsxs)(v.A, {
              maxWidth: !U.themeStretch && 'xl',
              children: [
                (0, $.jsx)(z.A, {
                  heading: 'Support Material',
                  links: [
                    { name: 'Dashboard', href: y.f.dashboard.root },
                    { name: 'Support Material' },
                  ],
                  action: (0, $.jsxs)(c.A, {
                    spacing: 2,
                    alignItems: 'center',
                    flexDirection: 'row',
                    children: [
                      J &&
                        (null === J || void 0 === J ? void 0 : J.supportMaterials) &&
                        (null === J ||
                        void 0 === J ||
                        null === (e = J.supportMaterials) ||
                        void 0 === e
                          ? void 0
                          : e.length) > 0 &&
                        (0, $.jsx)(u.A, {
                          sx: {
                            borderRadius: '8px',
                            padding: '6px 16px',
                            fontSize: '14px',
                            backgroundColor: '#fda92d',
                            ':hover': { backgroundColor: '#B66816' },
                          },
                          children: (0, $.jsxs)(t.CSVLink, {
                            data: be,
                            headers: [
                              { label: 'sl', key: 'sl' },
                              { label: 'Title', key: 'title' },
                              { label: 'Description', key: 'description' },
                              { label: 'Lab Model', key: 'lab_model' },
                            ],
                            filename: 'Support Material-List.csv',
                            style: {
                              textDecoration: 'none',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                            },
                            children: [
                              (0, $.jsx)(g.A, { sx: { marginRight: '5px' } }),
                              ' Download (',
                              null === J || void 0 === J ? void 0 : J.supportMaterials.length,
                              ')',
                            ],
                          }),
                        }),
                      (0, $.jsx)(u.A, {
                        onClick: () => ee(!0),
                        variant: 'contained',
                        startIcon: (0, $.jsx)(k.A, { icon: 'mingcute:add-line' }),
                        children: 'New Support Material',
                      }),
                    ],
                  }),
                  sx: { mb: { xs: 3, md: 5 } },
                }),
                (0, $.jsxs)(d.A, {
                  children: [
                    (0, $.jsx)(c.A, {
                      direction: 'row',
                      alignItems: 'start',
                      justifyContent: 'space-between',
                      display: 'flex',
                      children: (0, $.jsx)(ce, {
                        onFilters: (e, l) => te(l),
                        isSearchAvailable: !0,
                        setSelectedLabModel: Y,
                      }),
                    }),
                    !(null !== V && void 0 !== V && V.dense) &&
                      (null === H || void 0 === H ? void 0 : H.label) &&
                      (0, $.jsx)(ve, {
                        filters: [
                          {
                            title: 'Lab Model',
                            value: null === H || void 0 === H ? void 0 : H.label,
                          },
                        ],
                        onFilters: je,
                        onResetFilters: je,
                        results: null === ne || void 0 === ne ? void 0 : ne.length,
                        sx: { p: 2.5, pt: 0 },
                      }),
                    (0, $.jsxs)(m.A, {
                      sx: { position: 'relative', overflow: 'unset' },
                      children: [
                        (0, $.jsx)(L.Uv, {
                          dense: V.dense,
                          numSelected:
                            null === (l = V.selected) || void 0 === l ? void 0 : l.length,
                          rowCount: null === ne || void 0 === ne ? void 0 : ne.length,
                          onSelectAllRows: (e) => {
                            V.onSelectAllRows(
                              e,
                              ne.map((e) => e.id)
                            );
                          },
                          action: (0, $.jsxs)(c.A, {
                            direction: 'row',
                            children: [
                              (0, $.jsx)(p.A, {
                                title: 'Sent',
                                children: (0, $.jsx)(h.A, {
                                  color: 'primary',
                                  children: (0, $.jsx)(k.A, { icon: 'iconamoon:send-fill' }),
                                }),
                              }),
                              (0, $.jsx)(p.A, {
                                title: 'Download',
                                children: (0, $.jsx)(h.A, {
                                  color: 'primary',
                                  children: (0, $.jsx)(k.A, { icon: 'eva:download-outline' }),
                                }),
                              }),
                              (0, $.jsx)(p.A, {
                                title: 'Print',
                                children: (0, $.jsx)(h.A, {
                                  color: 'primary',
                                  children: (0, $.jsx)(k.A, {
                                    icon: 'solar:printer-minimalistic-bold',
                                  }),
                                }),
                              }),
                              (0, $.jsx)(p.A, {
                                title: 'Delete',
                                children: (0, $.jsx)(h.A, {
                                  color: 'primary',
                                  onClick: W.onTrue,
                                  children: (0, $.jsx)(k.A, { icon: 'solar:trash-bin-trash-bold' }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, $.jsx)(D.A, {
                          children: (0, $.jsxs)(a.A, {
                            size: V.dense ? 'small' : 'medium',
                            sx: { minWidth: 800 },
                            children: [
                              (0, $.jsx)(L.er, {
                                order: V.order,
                                orderBy: V.orderBy,
                                headLabel: ae,
                                rowCount: null === ne || void 0 === ne ? void 0 : ne.length,
                                numSelected:
                                  null === (i = V.selected) || void 0 === i ? void 0 : i.length,
                                onSort: V.onSort,
                              }),
                              G &&
                                (0, $.jsx)(x.A, {
                                  children: (0, $.jsx)(j.A, {
                                    children: (0, $.jsx)(b.A, {
                                      align: 'center',
                                      colSpan: 12,
                                      sx: { py: 3 },
                                      children: (0, $.jsx)(A.A, {
                                        sx: { textAlign: 'center' },
                                        children: (0, $.jsx)(f.A, { color: 'warning' }),
                                      }),
                                    }),
                                  }),
                                }),
                              (0, $.jsx)(x.A, {
                                children: (ne || []).map((e, l) => {
                                  var i;
                                  return (0, $.jsx)(
                                    q,
                                    {
                                      index: l,
                                      page: V.page + 1,
                                      rowsPerPage: X || V.rowsPerPage || 5,
                                      handleEditClick: ge,
                                      row: e,
                                      selected:
                                        null === V ||
                                        void 0 === V ||
                                        null === (i = V.selected) ||
                                        void 0 === i
                                          ? void 0
                                          : i.includes(e.id),
                                      onSelectRow: () => V.onSelectRow(e.id),
                                      onViewRow: () => me(e.id),
                                      onEditRow: () => he(e.id),
                                      onDeleteRow: () => xe(e.id),
                                      loading: G,
                                      colSpan: null === ae || void 0 === ae ? void 0 : ae.length,
                                    },
                                    e.id
                                  );
                                }),
                              }),
                              (0, $.jsx)(L.Sm, { notFound: pe }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    (0, $.jsx)(L.We, {
                      count: re || 0,
                      page: V.page,
                      rowsPerPage: V.rowsPerPage,
                      onPageChange: V.onChangePage,
                      identifier: Q,
                      onRowsPerPageChange: V.onChangeRowsPerPage,
                      dense: V.dense,
                      onChangeDense: V.onChangeDense,
                    }),
                  ],
                }),
              ],
            }),
            (0, $.jsx)(F.T, {
              open: W.value,
              onClose: W.onFalse,
              title: 'Delete',
              content: (0, $.jsxs)($.Fragment, {
                children: [
                  'Are you sure want to delete ',
                  (0, $.jsxs)('strong', { children: [' ', V.selected.length, ' '] }),
                  ' items?',
                ],
              }),
              action: (0, $.jsx)(u.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  W.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
    },
    9109: (e, l, i) => {
      var o = i(24994);
      l.A = void 0;
      var t = o(i(40039)),
        n = i(70579);
      l.A = (0, t.default)(
        (0, n.jsx)('path', {
          d: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2M9.5 14.67V9.33c0-.79.88-1.27 1.54-.84l4.15 2.67c.61.39.61 1.29 0 1.68l-4.15 2.67c-.66.43-1.54-.05-1.54-.84',
        }),
        'PlayCircleRounded'
      );
    },
    5201: (e, l, i) => {
      var o = i(24994);
      l.A = void 0;
      var t = o(i(40039)),
        n = i(70579);
      l.A = (0, t.default)(
        (0, n.jsx)('path', {
          d: 'M14.17 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V9.83c0-.53-.21-1.04-.59-1.41l-4.83-4.83c-.37-.38-.88-.59-1.41-.59M8 15h8c.55 0 1 .45 1 1s-.45 1-1 1H8c-.55 0-1-.45-1-1s.45-1 1-1m0-4h8c.55 0 1 .45 1 1s-.45 1-1 1H8c-.55 0-1-.45-1-1s.45-1 1-1m0-4h5c.55 0 1 .45 1 1s-.45 1-1 1H8c-.55 0-1-.45-1-1s.45-1 1-1',
        }),
        'TextSnippetRounded'
      );
    },
  },
]);
//# sourceMappingURL=1108.b5d91e49.chunk.js.map
