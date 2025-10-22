'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [8156],
  {
    38156: (e, i, n) => {
      n.r(i), n.d(i, { default: () => Ae });
      var t = n(65043),
        o = n(73216),
        l = n(79456),
        s = n(19252),
        d = n(68903),
        r = n(12110),
        a = n(94496),
        c = n(39336),
        u = n(96446),
        x = n(74600),
        v = n(22590),
        h = n(1427),
        p = n(16236),
        g = n(29070),
        j = n(83858),
        m = n(71806),
        A = n(8555),
        f = n(68738),
        b = n(39652),
        _ = n(73460),
        y = n(71716),
        C = n(49633),
        w = n(67784),
        S = n(51787),
        I = n(79650),
        P = n(77739),
        z = n(97334),
        D = n(64832),
        U = n(77804),
        k = n(69600),
        F = n(7805),
        T = n(80899),
        W = n(24858),
        E = n(18403),
        B = n(38246),
        M = n(26240),
        Y = n(74802),
        O = n(30344),
        R = n(19042),
        N = n(83462),
        q = n(4219),
        L = n(35316),
        K = n(33155),
        V = n(63471),
        $ = n(62954),
        X = n(26487),
        G = n(94289),
        H = n(75869),
        J = n(13909),
        Q = n(77105),
        Z = n(69039),
        ee = n(70579);
      const ie = (e) => {
        let {
          title: i,
          uploadUrl: n,
          deleteUrl: o,
          setImagesPreview: s,
          imagesPreview: d,
          isMultiple: r,
          theme: c,
          onChangeUpdate: v,
          isUpdate: h,
          width: p,
        } = e;
        const g = (0, l.wA)(),
          j = o || '/file/admin/delete',
          [m, A] = (0, t.useState)(''),
          [f, b] = (0, t.useState)({ status: !1, id: '' });
        console.log(f);
        const [_, C] = (0, t.useState)(!1);
        console.log(c);
        const w = (e) => {
            var i;
            C(!0);
            const n = e,
              { size: t, sizeInKb: o } = (function (e) {
                const i = parseInt(Math.floor(Math.log(e) / Math.log(1024)), 10);
                return 0 === e
                  ? '0 Byte'
                  : {
                      size: `${Math.round(e / 1024 ** i, 2)} ${['Bytes', 'KB', 'MB', 'GB', 'TB'][i]}`,
                      sizeInKb: Math.round(e / 1024),
                    };
              })(null === (i = n[0]) || void 0 === i ? void 0 : i.size);
            o >= 4096 ? A(`${t} file size is too large - Max Limit 4MB`) : (A(''), S(n)), C(!1);
          },
          S = (e) => {
            e.forEach((e) => {
              const i = new FileReader();
              (i.onload = async () => {
                if (2 === i.readyState)
                  try {
                    C(!0);
                    const e = await (0, J.bE)('/file/admin/upload', { file: i.result });
                    e &&
                      (s([...d, e]),
                      g((0, Z.P)({ type: 'success', message: 'Uploaded SuccessFully' })),
                      C(!1));
                  } catch (e) {
                    C(!1), g((0, Z.P)({ type: 'error', message: 'Upload Fail' }));
                  }
              }),
                i.readAsDataURL(e);
            });
          },
          { getRootProps: I, getInputProps: P } = (0, K.VB)({ multiple: !1, onDrop: w }),
          D = async (e) => {
            try {
              b({ status: !0, id: e });
              const i = await (0, J.bE)(j, { public_id: e });
              'ok' === (null === i || void 0 === i ? void 0 : i.result) ||
              'not found' === (null === i || void 0 === i ? void 0 : i.result) ||
              'File deleted successfully' === (null === i || void 0 === i ? void 0 : i.message)
                ? (s(null === d || void 0 === d ? void 0 : d.filter((i) => i.public_id !== e)),
                  g((0, Z.P)({ type: 'success', message: 'File removed' })))
                : g((0, Z.P)({ type: 'error', message: 'File delete fail, try again' })),
                b({ status: !1, id: e }),
                h && v && v(e, 'remove');
            } catch (i) {
              b({ status: !1, id: e }),
                g((0, Z.P)({ type: 'error', message: 'File delete fail, try again' }));
            }
          };
        return (0, ee.jsxs)('div', {
          children: [
            !r && (null === d || void 0 === d ? void 0 : d.length) >= 1
              ? ''
              : (0, ee.jsxs)(ee.Fragment, {
                  children: [
                    'standard' === (null === c || void 0 === c ? void 0 : c.type) &&
                      (0, ee.jsx)(Q.BF, {
                        handleRemoveImage: () => {
                          var e;
                          return D(null === (e = d[0]) || void 0 === e ? void 0 : e.public_id);
                        },
                        imagesPreview: d,
                        name: '',
                        maxSize: 4194304,
                        onDrop: (e) => {
                          w(e), null === c || void 0 === c || c.handleDrop(e);
                        },
                        helperText: (0, ee.jsxs)(a.A, {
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
                            (0, ee.jsx)('br', {}),
                            ' max size of ',
                            (0, G.tm)(4194304),
                          ],
                        }),
                      }),
                    'basic' === (null === c || void 0 === c ? void 0 : c.type) &&
                      (0, ee.jsxs)('div', {
                        ...I(),
                        children: [
                          (0, ee.jsx)('input', { ...P() }),
                          (0, ee.jsxs)(x.A, {
                            flexDirection: 'row',
                            alignItems: 'center',
                            children: [
                              (0, ee.jsxs)(x.A, {
                                alignItems: 'center',
                                justifyContent: 'center',
                                spacing: 1,
                                sx: {
                                  width: 100,
                                  height: 100,
                                  borderRadius: 1,
                                  border: '1px dashed #919EAB33',
                                  textAlign: 'center',
                                  backgroundColor: '#919EAB14',
                                  color: '#b0b0b0',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  '&:hover': { borderColor: '#888' },
                                },
                                children: [
                                  (0, ee.jsx)($.A, {
                                    fontSize: 'medium',
                                    sx: { color: '#b0b0b0' },
                                  }),
                                  (0, ee.jsx)(a.A, {
                                    variant: 'body2',
                                    sx: { fontSize: 12, color: '#b0b0b0' },
                                    children: 'Upload File',
                                  }),
                                  _ && (0, ee.jsx)(z.A, { size: 16, sx: { color: '#b0b0b0' } }),
                                ],
                              }),
                              m &&
                                (0, ee.jsx)(X.A, {
                                  sx: { mx: 1 },
                                  label: m,
                                  color: 'error',
                                  variant: 'outlined',
                                }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
            'basic' === (null === c || void 0 === c ? void 0 : c.type) &&
              (null === d || void 0 === d ? void 0 : d.length) >= 1 &&
              (0, ee.jsx)(x.A, {
                flexDirection: 'column',
                children:
                  null === d || void 0 === d
                    ? void 0
                    : d.map((e, i) =>
                        (0, ee.jsxs)(
                          x.A,
                          {
                            sx: {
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
                              (0, ee.jsxs)(x.A, {
                                direction: 'row',
                                alignItems: 'center',
                                children: [
                                  (0, ee.jsx)('img', {
                                    alt: null === e || void 0 === e ? void 0 : e.public_id,
                                    src: H,
                                    style: {
                                      width: '80px',
                                      height: '60px',
                                      objectFit: 'contain',
                                      filter:
                                        null !== f &&
                                        void 0 !== f &&
                                        f.status &&
                                        (null === f || void 0 === f ? void 0 : f.id) ===
                                          (null === e || void 0 === e ? void 0 : e.public_id)
                                          ? 'grayscale(1)'
                                          : 'none',
                                    },
                                  }),
                                  (0, ee.jsx)(u.A, {
                                    sx: { display: 'flex', flexWrap: 'wrap', width: '30px' },
                                    children: (0, ee.jsx)(a.A, {
                                      sx: { fontSize: '12px' },
                                      children: null === e || void 0 === e ? void 0 : e.url,
                                    }),
                                  }),
                                ],
                              }),
                              null !== f &&
                              void 0 !== f &&
                              f.status &&
                              (null === f || void 0 === f ? void 0 : f.id) ===
                                (null === e || void 0 === e ? void 0 : e.public_id)
                                ? (0, ee.jsx)(z.A, { size: 14, sx: { mx: 1 } })
                                : (0, ee.jsx)(y.A, {
                                    onClick: () =>
                                      D(null === e || void 0 === e ? void 0 : e.public_id),
                                    color: 'error',
                                    sx: { width: 30, height: 30, mx: 1 },
                                    children: (0, ee.jsx)(V.A, { fontSize: 'small' }),
                                  }),
                            ],
                          },
                          i
                        )
                      ),
              }),
          ],
        });
      };
      function ne(e) {
        let { open: i, setOpen: n, isUpdate: s, setOpenContentId: r, isAcademyCourse: c } = e;
        const u = (0, M.A)(),
          v = (0, O.A)(u.breakpoints.down('md')),
          h = (0, o.g)(),
          { loading: p } = (0, l.d4)((e) => ({ loading: e.country.loading })),
          g = () => {
            n(!1), r({});
          },
          j = (0, l.wA)(),
          [m, A] = (0, t.useState)([]),
          [f, b] = (0, t.useState)([]),
          [_, w] = (0, t.useState)(!0);
        console.log(_);
        const S = T.Ik().shape({
            title: T.Yj().required('Title is required'),
            description: T.Yj(),
            priority: T.ai(),
            type: T.Yj(),
            video_url: T.Yj().when('is_preview', {
              is: !0,
              then: (e) => e.required('Video URL is required for preview content'),
              otherwise: (e) => e,
            }),
            is_youtube: T.lc(),
            is_preview: T.zM(),
          }),
          I = (0, t.useMemo)(
            () =>
              null !== s && void 0 !== s && s._id
                ? {
                    title: (null === s || void 0 === s ? void 0 : s.title) || '',
                    description: (null === s || void 0 === s ? void 0 : s.description) || '',
                    priority: (null === s || void 0 === s ? void 0 : s.priority) || 0,
                    type: (null === s || void 0 === s ? void 0 : s.type) || '',
                    video_url: (null === s || void 0 === s ? void 0 : s.video_url) || '',
                    is_youtube: (null === s || void 0 === s ? void 0 : s.is_youtube) || !0,
                    is_free: _ || !0,
                    is_preview: null === s || void 0 === s ? void 0 : s.is_preview,
                  }
                : {
                    title: '',
                    description: '',
                    priority: 0,
                    type: '',
                    video_url: '',
                    is_youtube: !0,
                    is_free: !0,
                  },
            [
              null === s || void 0 === s ? void 0 : s._id,
              null === s || void 0 === s ? void 0 : s.title,
              null === s || void 0 === s ? void 0 : s.description,
              null === s || void 0 === s ? void 0 : s.priority,
              null === s || void 0 === s ? void 0 : s.type,
              null === s || void 0 === s ? void 0 : s.video_url,
              null === s || void 0 === s ? void 0 : s.is_youtube,
              null === s || void 0 === s ? void 0 : s.is_preview,
              _,
            ]
          );
        (0, t.useEffect)(() => {
          w(null === s || void 0 === s ? void 0 : s.is_free);
        }, [null === s || void 0 === s ? void 0 : s.is_free]);
        const P = (0, W.mN)({ resolver: (0, E.t)(S), defaultValues: I }),
          {
            reset: z,
            watch: U,
            handleSubmit: k,
            formState: { isSubmitting: F },
          } = P,
          K = () => {
            z(I);
          };
        (0, t.useEffect)(() => {
          null !== s &&
            void 0 !== s &&
            s._id &&
            (A(null === s || void 0 === s ? void 0 : s.pdf_url),
            b(null === s || void 0 === s ? void 0 : s.training_pdf_url));
        }, [s]);
        const V = k(async (e) => {
          console.log(e);
          const i = {
              state: {
                ...e,
                is_free: _,
                training_pdf_url: f,
                pdf_url: m,
                course: null === h || void 0 === h ? void 0 : h.id,
              },
              dispatch: j,
              handleClose: g,
              handleClear: K,
            },
            n = {
              state: {
                ...e,
                is_free: _,
                training_pdf_url: f,
                pdf_url: m,
                course: null === h || void 0 === h ? void 0 : h.id,
              },
              ContentId: null === s || void 0 === s ? void 0 : s._id,
              dispatch: j,
              handleClose: g,
              handleClear: K,
            };
          null !== s && void 0 !== s && s._id ? j((0, D.B4)(n)) : j((0, D.sY)(i)), g(), K();
        });
        (0, t.useEffect)(() => {
          z({});
        }, [z]);
        const $ = U('is_preview'),
          X = !(null === s || void 0 === s || !s._id),
          G = (0, ee.jsxs)(x.A, {
            spacing: 3,
            sx: { p: 1, px: 0 },
            children: [
              (0, ee.jsx)(x.A, {
                spacing: 1.5,
                children: (0, ee.jsxs)(x.A, {
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  children: [
                    (0, ee.jsxs)(x.A, {
                      direction: 'row',
                      alignItems: 'center',
                      children: [
                        (0, ee.jsx)(a.A, { children: 'Free Content' }),
                        (0, ee.jsx)(R.A, {
                          name: 'is_free',
                          label: 'Free Content',
                          checked: _,
                          onChange: () => {
                            w(!_);
                          },
                        }),
                      ],
                    }),
                    (0, ee.jsxs)(x.A, {
                      direction: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      spacing: 0.5,
                      children: [
                        (0, ee.jsx)(Q.SF, {
                          name: 'is_preview',
                          sx: { p: 0, m: 0, width: 'auto' },
                        }),
                        (0, ee.jsx)(a.A, {
                          variant: 'body2',
                          color: 'text.primary',
                          children: 'Is Preview',
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, ee.jsxs)(ee.Fragment, {
                children: [
                  (0, ee.jsx)(x.A, {
                    spacing: 1.5,
                    sx: { flexDirection: 'row' },
                    children: (0, ee.jsx)(Q.o3, {
                      name: 'title',
                      label: 'Title',
                      type: 'text',
                      required: !0,
                      placeholder: 'Title',
                    }),
                  }),
                  (0, ee.jsx)(x.A, {
                    spacing: 1.5,
                    children: (0, ee.jsxs)(d.Ay, {
                      container: !0,
                      spacing: 1.5,
                      children: [
                        (0, ee.jsx)(d.Ay, {
                          item: !0,
                          xs: 12,
                          md: 6,
                          children: (0, ee.jsx)(Q.o3, {
                            name: 'priority',
                            label: 'Priority',
                            type: 'number',
                            placeholder: 'Priority',
                            fullWidth: !0,
                          }),
                        }),
                        (0, ee.jsx)(d.Ay, {
                          item: !0,
                          xs: 12,
                          md: 6,
                          children: (0, ee.jsx)(Q.o3, {
                            name: 'video_url',
                            label: 'YouTube Id',
                            type: 'text',
                            placeholder: 'YouTube video URL',
                            fullWidth: !0,
                            required: $,
                          }),
                        }),
                      ],
                    }),
                  }),
                  (0, ee.jsxs)(x.A, {
                    spacing: 1.5,
                    children: [
                      (0, ee.jsx)(a.A, { variant: 'subtitle2', children: 'Description' }),
                      (0, ee.jsx)(Q.CX, { simple: !0, name: 'description' }),
                    ],
                  }),
                  (0, ee.jsxs)(d.Ay, {
                    container: !0,
                    spacing: 1.5,
                    children: [
                      (0, ee.jsxs)(d.Ay, {
                        item: !0,
                        md: 6,
                        lg: 12,
                        children: [
                          (0, ee.jsx)(a.A, {
                            sx: { fontWeight: 600, fontSize: '12px', mb: 1.5 },
                            children: c ? 'Upload Study Material' : 'Upload PDF',
                          }),
                          (0, ee.jsx)(ie, {
                            uploadUrl: '',
                            setImagesPreview: A,
                            imagesPreview: m,
                            title: 'Upload Pdf',
                            onChangeUpdate: (e, i, n) => {
                              if ('remove' === i) {
                                const i =
                                  null === m || void 0 === m
                                    ? void 0
                                    : m.filter(
                                        (i) =>
                                          (null === i || void 0 === i ? void 0 : i.public_id) !== e
                                      );
                                if (e) {
                                  const e = {
                                    state: {
                                      ...s,
                                      is_free: _,
                                      training_pdf_url: f || [],
                                      course: null === h || void 0 === h ? void 0 : h.id,
                                      pdf_url:
                                        (null === i || void 0 === i ? void 0 : i.length) > 0
                                          ? i
                                          : [],
                                    },
                                    ContentId: null === s || void 0 === s ? void 0 : s._id,
                                    dispatch: j,
                                  };
                                  j((0, D.B4)(e));
                                }
                              }
                            },
                            isUpdate: X,
                            imageSize: 4,
                            width: '100%',
                          }),
                        ],
                      }),
                      (0, ee.jsxs)(d.Ay, {
                        item: !0,
                        md: 6,
                        lg: 12,
                        children: [
                          (0, ee.jsx)(a.A, {
                            sx: { fontWeight: 600, fontSize: '12px', mb: 2, mt: 1.5 },
                            children: 'Upload Training PDF',
                          }),
                          (0, ee.jsx)(ie, {
                            uploadUrl: 'stemxpert',
                            setImagesPreview: b,
                            imagesPreview: f,
                            title: 'Upload Training PDF',
                            onChangeUpdate: (e, i, n) => {
                              if ('remove' === i) {
                                const i =
                                  null === f || void 0 === f
                                    ? void 0
                                    : f.filter(
                                        (i) =>
                                          (null === i || void 0 === i ? void 0 : i.public_id) !== e
                                      );
                                if (e) {
                                  const e = {
                                    state: {
                                      ...s,
                                      is_free: _,
                                      training_pdf_url:
                                        (null === i || void 0 === i ? void 0 : i.length) > 0
                                          ? i
                                          : [],
                                      course: null === h || void 0 === h ? void 0 : h.id,
                                      pdf_url: m || [],
                                    },
                                    ContentId: null === s || void 0 === s ? void 0 : s._id,
                                    dispatch: j,
                                  };
                                  j((0, D.B4)(e));
                                }
                              }
                            },
                            isUpdate: X,
                            imageSize: 4,
                            width: '100%',
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, ee.jsxs)(x.A, {
                direction: 'row',
                justifyContent: 'end',
                spacing: 1,
                sx: { marginBottom: '1rem', alignItems: 'center' },
                children: [
                  (0, ee.jsx)(C.A, { variant: 'outlined', onClick: g, children: 'Close' }),
                  (0, ee.jsx)(B.A, {
                    type: 'submit',
                    variant: 'contained',
                    size: 'medium',
                    loading: F || p,
                    sx: { color: 'white' },
                    color: 'warning',
                    children: 'Submit Form',
                  }),
                ],
              }),
            ],
          });
        return (0, ee.jsx)('div', {
          children: (0, ee.jsxs)(N.A, {
            fullScreen: v,
            open: i,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, ee.jsx)(y.A, {
                'aria-label': 'close',
                onClick: g,
                sx: { position: 'absolute', top: 0, right: 0, m: 1 },
                children: (0, ee.jsx)(Y.A, { sx: { fontSize: '20px' } }),
              }),
              (0, ee.jsx)(q.A, {
                id: 'responsive-dialog-title',
                children: null !== s && void 0 !== s && s._id ? 'Update Content' : 'Create Content',
              }),
              (0, ee.jsx)(L.A, {
                sx: { minWidth: '500px' },
                children: (0, ee.jsx)(Q.Ay, { methods: P, onSubmit: V, children: G }),
              }),
            ],
          }),
        });
      }
      ie.defaultProps = { theme: { type: 'basic' } };
      var te = n(80229),
        oe = n(30279),
        le = n(22505),
        se = n(84882),
        de = n(21337),
        re = n(85473),
        ae = n(36982),
        ce = n(94814),
        ue = n(59229);
      const xe = n.p + 'static/media/training-kit-pdf.e7b00182c4038a2299911e64403a1c27.svg';
      var ve = n(40846),
        he = n(50402);
      function pe(e) {
        let {
          open: i,
          setOpen: n,
          isUpdate: s,
          contentId: r,
          handleToggleCollabse: c,
          setOpenSubContentId: u,
          isAcademyCourse: v,
        } = e;
        const h = (0, M.A)(),
          p = (0, O.A)(h.breakpoints.down('md')),
          g = (0, o.g)(),
          { loading: j } = (0, l.d4)((e) => ({ loading: e.country.loading })),
          m = () => {
            n(!1), u('');
          },
          A = (0, l.wA)(),
          [f, b] = (0, t.useState)([]),
          [_, w] = (0, t.useState)([]),
          [S, I] = (0, t.useState)(!0);
        console.log(S);
        const P = T.Ik().shape({
            title: T.Yj().required(),
            description: T.Yj(),
            priority: T.ai(),
            type: T.Yj(),
            video_url: T.Yj(),
            is_youtube: T.lc(),
          }),
          z = (0, t.useMemo)(
            () =>
              null !== s && void 0 !== s && s._id
                ? {
                    title: (null === s || void 0 === s ? void 0 : s.title) || '',
                    description: (null === s || void 0 === s ? void 0 : s.description) || '',
                    priority: (null === s || void 0 === s ? void 0 : s.priority) || 0,
                    type: (null === s || void 0 === s ? void 0 : s.type) || '',
                    video_url: (null === s || void 0 === s ? void 0 : s.video_url) || '',
                    is_youtube: (null === s || void 0 === s ? void 0 : s.is_youtube) || !0,
                    is_free: S || !0,
                    is_preview: null === s || void 0 === s ? void 0 : s.is_preview,
                  }
                : {
                    title: '',
                    description: '',
                    priority: 0,
                    type: '',
                    video_url: '',
                    is_youtube: !0,
                    is_free: !0,
                  },
            [
              null === s || void 0 === s ? void 0 : s._id,
              null === s || void 0 === s ? void 0 : s.title,
              null === s || void 0 === s ? void 0 : s.description,
              null === s || void 0 === s ? void 0 : s.priority,
              null === s || void 0 === s ? void 0 : s.type,
              null === s || void 0 === s ? void 0 : s.video_url,
              null === s || void 0 === s ? void 0 : s.is_youtube,
              null === s || void 0 === s ? void 0 : s.is_preview,
              S,
            ]
          );
        (0, t.useEffect)(() => {
          I(null === s || void 0 === s ? void 0 : s.is_free);
        }, [null === s || void 0 === s ? void 0 : s.is_free]);
        const U = (0, W.mN)({ resolver: (0, E.t)(P), defaultValues: z }),
          {
            reset: k,
            handleSubmit: F,
            formState: { isSubmitting: K },
          } = U,
          V = () => {
            k(z);
          };
        (0, t.useEffect)(() => {
          null !== s &&
            void 0 !== s &&
            s._id &&
            (b(null === s || void 0 === s ? void 0 : s.pdf_url),
            w(null === s || void 0 === s ? void 0 : s.training_pdf_url));
        }, [s]);
        const $ = F(async (e) => {
          console.log(e);
          const i = {
              state: {
                ...e,
                is_free: S,
                training_pdf_url: _,
                pdf_url: f,
                course: null === g || void 0 === g ? void 0 : g.id,
                main_content: null === r || void 0 === r ? void 0 : r._id,
                is_sub_content: !0,
              },
              dispatch: A,
              handleClose: m,
              handleClear: V,
              handleToggleCollabse: c,
            },
            n = {
              state: {
                ...e,
                is_free: S,
                training_pdf_url: _,
                pdf_url: f,
                course: null === g || void 0 === g ? void 0 : g.id,
                main_content: null === r || void 0 === r ? void 0 : r._id,
                is_sub_content: !0,
              },
              ContentId: null === s || void 0 === s ? void 0 : s._id,
              is_sub_content: !0,
              dispatch: A,
              handleClose: m,
              handleClear: V,
            };
          null !== s && void 0 !== s && s._id ? A((0, D.B4)(n)) : A((0, D.sY)(i)), m(), V();
        });
        (0, t.useEffect)(() => {
          k({});
        }, [k]);
        const X = !(null === s || void 0 === s || !s._id),
          G = (0, ee.jsxs)(x.A, {
            spacing: 3,
            sx: { p: 1, px: 0 },
            children: [
              (0, ee.jsx)(x.A, {
                spacing: 1.5,
                children: (0, ee.jsxs)(x.A, {
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  children: [
                    (0, ee.jsxs)(x.A, {
                      direction: 'row',
                      alignItems: 'center',
                      children: [
                        (0, ee.jsx)(a.A, { children: 'Free Content' }),
                        (0, ee.jsx)(R.A, {
                          name: 'is_free',
                          label: 'Free Content',
                          checked: S,
                          onChange: () => {
                            I(!S);
                          },
                        }),
                      ],
                    }),
                    (0, ee.jsxs)(x.A, {
                      direction: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      spacing: 0.5,
                      children: [
                        (0, ee.jsx)(Q.SF, {
                          name: 'is_preview',
                          sx: { p: 0, m: 0, width: 'auto' },
                        }),
                        (0, ee.jsx)(a.A, {
                          variant: 'body2',
                          color: 'text.primary',
                          children: 'Is Preview',
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, ee.jsxs)(ee.Fragment, {
                children: [
                  (0, ee.jsx)(x.A, {
                    spacing: 1.5,
                    sx: { flexDirection: 'row' },
                    children: (0, ee.jsx)(Q.o3, {
                      name: 'title',
                      label: 'Title',
                      type: 'text',
                      required: !0,
                      placeholder: 'Title',
                    }),
                  }),
                  (0, ee.jsx)(x.A, {
                    spacing: 1.5,
                    children: (0, ee.jsxs)(d.Ay, {
                      container: !0,
                      spacing: 1.5,
                      children: [
                        (0, ee.jsx)(d.Ay, {
                          item: !0,
                          xs: 12,
                          md: 6,
                          children: (0, ee.jsx)(Q.o3, {
                            name: 'priority',
                            label: 'Priority',
                            type: 'number',
                            placeholder: 'Priority',
                            fullWidth: !0,
                          }),
                        }),
                        (0, ee.jsx)(d.Ay, {
                          item: !0,
                          xs: 12,
                          md: 6,
                          children: (0, ee.jsx)(Q.o3, {
                            name: 'video_url',
                            label: 'YouTube Id',
                            type: 'text',
                            placeholder: 'YouTube video URL',
                            fullWidth: !0,
                          }),
                        }),
                      ],
                    }),
                  }),
                  (0, ee.jsxs)(x.A, {
                    spacing: 1.5,
                    children: [
                      (0, ee.jsx)(a.A, { variant: 'subtitle2', children: 'Description' }),
                      (0, ee.jsx)(Q.CX, { simple: !0, name: 'description' }),
                    ],
                  }),
                  (0, ee.jsxs)(d.Ay, {
                    container: !0,
                    spacing: 1.5,
                    children: [
                      (0, ee.jsxs)(d.Ay, {
                        item: !0,
                        md: 6,
                        lg: 12,
                        children: [
                          (0, ee.jsx)(a.A, {
                            sx: { fontWeight: 600, fontSize: '12px', mb: 2 },
                            children: v ? 'Upload Study Material' : 'Upload PDF',
                          }),
                          (0, ee.jsx)(ie, {
                            uploadUrl: '',
                            setImagesPreview: b,
                            imagesPreview: f,
                            title: 'Upload Pdf',
                            onChangeUpdate: (e, i, n) => {
                              if ('remove' === i) {
                                const i =
                                  null === f || void 0 === f
                                    ? void 0
                                    : f.filter(
                                        (i) =>
                                          (null === i || void 0 === i ? void 0 : i.public_id) !== e
                                      );
                                if (e) {
                                  const e = {
                                    state: {
                                      ...s,
                                      is_free: S,
                                      training_pdf_url: _ || [],
                                      course: null === g || void 0 === g ? void 0 : g.id,
                                      pdf_url:
                                        (null === i || void 0 === i ? void 0 : i.length) > 0
                                          ? i
                                          : [],
                                    },
                                    ContentId: null === s || void 0 === s ? void 0 : s._id,
                                    dispatch: A,
                                  };
                                  A((0, D.B4)(e));
                                }
                              }
                            },
                            isUpdate: X,
                            imageSize: 4,
                            width: '100%',
                          }),
                        ],
                      }),
                      (0, ee.jsxs)(d.Ay, {
                        item: !0,
                        md: 6,
                        lg: 12,
                        children: [
                          (0, ee.jsx)(a.A, {
                            sx: { fontWeight: 600, fontSize: '12px', mb: 2, mt: 2 },
                            children: 'Upload Training PDF',
                          }),
                          (0, ee.jsx)(ie, {
                            uploadUrl: 'stemxpert',
                            setImagesPreview: w,
                            imagesPreview: _,
                            title: 'Upload Training PDF',
                            onChangeUpdate: (e, i, n) => {
                              if ('remove' === i) {
                                const i =
                                  null === _ || void 0 === _
                                    ? void 0
                                    : _.filter(
                                        (i) =>
                                          (null === i || void 0 === i ? void 0 : i.public_id) !== e
                                      );
                                if (e) {
                                  const e = {
                                    state: {
                                      ...s,
                                      is_free: S,
                                      training_pdf_url:
                                        (null === i || void 0 === i ? void 0 : i.length) > 0
                                          ? i
                                          : [],
                                      course: null === g || void 0 === g ? void 0 : g.id,
                                      pdf_url: f || [],
                                    },
                                    ContentId: null === s || void 0 === s ? void 0 : s._id,
                                    dispatch: A,
                                  };
                                  A((0, D.B4)(e));
                                }
                              }
                            },
                            isUpdate: X,
                            imageSize: 4,
                            width: '100%',
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, ee.jsxs)(x.A, {
                direction: 'row',
                justifyContent: 'end',
                spacing: 1,
                sx: { marginBottom: '1rem', alignItems: 'center' },
                children: [
                  (0, ee.jsx)(C.A, { variant: 'outlined', onClick: m, children: 'Close' }),
                  (0, ee.jsx)(B.A, {
                    type: 'submit',
                    variant: 'contained',
                    size: 'medium',
                    loading: K || j,
                    sx: { color: 'white' },
                    color: 'warning',
                    children: 'Submit Form',
                  }),
                ],
              }),
            ],
          });
        return (0, ee.jsx)('div', {
          children: (0, ee.jsxs)(N.A, {
            fullScreen: p,
            open: i,
            'aria-labelledby': 'responsive-dialog-title',
            children: [
              (0, ee.jsx)(y.A, {
                'aria-label': 'close',
                onClick: m,
                sx: { position: 'absolute', top: 0, right: 0, m: 1 },
                children: (0, ee.jsx)(Y.A, { sx: { fontSize: '20px' } }),
              }),
              (0, ee.jsxs)(q.A, {
                id: 'responsive-dialog-title',
                children: [
                  null !== s && void 0 !== s && s._id ? 'Update Sub-Content' : 'Create Sub-Content',
                  (0, ee.jsxs)(x.A, {
                    direction: 'row',
                    sx: { mt: 0.5 },
                    children: [
                      (0, ee.jsx)(a.A, {
                        sx: { fontSize: '14px', fontWeight: 400, color: '#637381' },
                        children: 'Content:',
                      }),
                      (0, ee.jsx)(a.A, {
                        sx: { fontSize: '14px', fontWeight: 500, ml: 0.5 },
                        children: null === r || void 0 === r ? void 0 : r.title,
                      }),
                    ],
                  }),
                ],
              }),
              (0, ee.jsx)(L.A, {
                sx: { minWidth: '500px' },
                children: (0, ee.jsx)(Q.Ay, { methods: U, onSubmit: $, children: G }),
              }),
            ],
          }),
        });
      }
      var ge = n(69805);
      function je(e) {
        var i;
        let {
          row: n,
          subContents: s,
          setTableData: d,
          setOpenCreateContentDialog: r,
          setOpenContentId: v,
          createdContent: h,
          index: g,
          page: j,
          rowsPerPage: w,
          isAcademyCourse: S,
        } = e;
        const I = (0, ue.C)(),
          [z, k] = (0, t.useState)(!1),
          [F, T] = (0, t.useState)(null),
          [W, E] = (0, t.useState)(null),
          B = (0, l.wA)(),
          M = (0, ve.f)(),
          [Y, O] = (0, t.useState)(null),
          [N, q] = (0, t.useState)(null),
          L = () => {
            q(null), O(null);
          },
          K = (0, ue.C)(),
          V = (0, o.g)(),
          $ = (e, i, t) => {
            var o;
            const l = { ...t, is_active: i },
              s = {
                state: {
                  ...l,
                  course:
                    null === n || void 0 === n || null === (o = n.course) || void 0 === o
                      ? void 0
                      : o._id,
                },
                ContentId: null === t || void 0 === t ? void 0 : t._id,
                dispatch: B,
              };
            B((0, D.B4)(s)),
              d((e) => e.map((e) => (e.mainContent._id === n._id ? { ...e, mainContent: l } : e)));
          },
          X = (e) => {
            null !== e &&
              void 0 !== e &&
              e._id &&
              B(
                (0, D.Xm)({
                  ContentId: null === e || void 0 === e ? void 0 : e._id,
                  dispatch: B,
                  courseId: null === V || void 0 === V ? void 0 : V.id,
                })
              ),
              K.onFalse();
          },
          [G, H] = (0, t.useState)(!1),
          J = () => {
            H((e) => !e), I.onToggle();
          };
        (0, t.useEffect)(() => {
          null !== s &&
            void 0 !== s &&
            s.some((e) => e._id === (null === h || void 0 === h ? void 0 : h._id)) &&
            H(!0);
        }, [h, s]),
          (0, t.useEffect)(() => {
            z && L();
          }, [h, z, s]);
        const { isUpdateAllowed: Q, isDeleteAllowed: Z } = (0, ge.J)('CONTENT');
        return (0, ee.jsxs)(ee.Fragment, {
          children: [
            z &&
              (0, ee.jsx)(pe, {
                isUpdate: F,
                setOpenContentId: T,
                setOpenSubContentId: T,
                setOpen: k,
                open: z,
                contentId: n,
                handleToggleCollabse: J,
                isAcademyCourse: S,
              }),
            (0, ee.jsxs)(f.A, {
              children: [
                (0, ee.jsxs)(b.A, { children: [' ', (j - 1) * w + g + 1] }),
                (0, ee.jsx)(b.A, {
                  align: 'left',
                  children: (0, ee.jsxs)(x.A, {
                    direction: 'row',
                    alignItems: 'center',
                    spacing: 1,
                    children: [
                      (0, ee.jsx)(a.A, {
                        variant: 'body2',
                        children: null === n || void 0 === n ? void 0 : n.title,
                      }),
                      (null === n || void 0 === n ? void 0 : n.is_preview) &&
                        (0, ee.jsx)(p.A, {
                          color: 'info',
                          sx: { width: 'auto', whiteSpace: 'nowrap' },
                          children: 'Preview',
                        }),
                    ],
                  }),
                }),
                (0, ee.jsx)(b.A, {
                  align: 'left',
                  children:
                    (null === s || void 0 === s ? void 0 : s.length) > 0
                      ? (0, ee.jsxs)(x.A, {
                          direction: 'row',
                          alignItems: 'center',
                          spacing: 1,
                          children: [
                            (0, ee.jsxs)(p.A, {
                              children: [
                                'Sub-Contents (',
                                null === s || void 0 === s ? void 0 : s.length,
                                ')',
                              ],
                            }),
                            (0, ee.jsx)(y.A, {
                              onClick: J,
                              sx: { padding: 0 },
                              children: G
                                ? (0, ee.jsx)(re.A, { fontSize: 'small' })
                                : (0, ee.jsx)(de.A, { fontSize: 'small' }),
                            }),
                          ],
                        })
                      : (0, ee.jsx)(C.A, {
                          variant: 'outlined',
                          startIcon: (0, ee.jsx)(le.A, {}),
                          onClick: () => k(!0),
                          sx: {
                            width: '132px',
                            height: '24px',
                            fontSize: '12px',
                            borderRadius: '6px',
                            color: '#6b7280',
                            borderColor: '#ccc',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            textTransform: 'none',
                            whiteSpace: 'nowrap',
                          },
                          children: 'New Sub-Content',
                        }),
                }),
                (0, ee.jsx)(b.A, {
                  align: 'center',
                  children: (0, ee.jsx)(p.A, {
                    color: null !== n && void 0 !== n && n.is_free ? 'success' : 'warning',
                    sx: { width: '59px' },
                    children: null !== n && void 0 !== n && n.is_free ? 'Free' : 'Paid',
                  }),
                }),
                (0, ee.jsx)(b.A, {
                  align: 'center',
                  children: (0, ee.jsxs)(x.A, {
                    direction: 'row',
                    alignItems: 'center',
                    spacing: 1,
                    children: [
                      (null === n || void 0 === n ? void 0 : n.is_youtube) &&
                        (0, ee.jsx)(ae.A, { sx: { color: 'red' } }),
                      (null === n || void 0 === n ? void 0 : n.is_pdf) &&
                        (0, ee.jsx)(u.A, {
                          component: 'img',
                          src: '/assets/icons/files/ic_pdf.svg',
                          sx: { width: 22, height: 22 },
                        }),
                      (null === n ||
                      void 0 === n ||
                      null === (i = n.training_pdf_url) ||
                      void 0 === i
                        ? void 0
                        : i.length) > 0 &&
                        (0, ee.jsx)(u.A, {
                          component: 'img',
                          src: xe,
                          sx: { width: 22, height: 22 },
                        }),
                    ],
                  }),
                }),
                (0, ee.jsxs)(b.A, {
                  align: 'left',
                  children: [
                    (0, ee.jsx)(R.A, {
                      checked: null === n || void 0 === n ? void 0 : n.is_active,
                      onChange: (e) => $(0, e.target.checked, n),
                    }),
                    (0, ee.jsx)(a.A, {
                      variant: 'caption',
                      children: null !== n && void 0 !== n && n.is_active ? 'Published' : 'Draft',
                    }),
                  ],
                }),
                (0, ee.jsxs)(b.A, {
                  align: 'left',
                  sx: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
                  children: [
                    (0, ee.jsx)(P.A, {
                      title: Q ? 'Edit' : 'You do not have permission',
                      children: (0, ee.jsx)(y.A, {
                        onClick: () => {
                          return (e = n), r(!0), void v(e);
                          var e;
                        },
                        sx: { pointerEvents: Q ? 'auto' : 'none' },
                        children: (0, ee.jsx)(U.A, { icon: 'solar:pen-bold' }),
                      }),
                    }),
                    (0, ee.jsx)(P.A, {
                      title: Z ? 'Delete' : 'You do not have permission',
                      children: (0, ee.jsx)(y.A, {
                        onClick: () => {
                          E(n), K.onTrue();
                        },
                        sx: { pointerEvents: Z ? 'auto' : 'none' },
                        children: (0, ee.jsx)(U.A, {
                          icon: 'mdi:delete',
                          color: 'gray',
                          fontSize: 20,
                        }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, ee.jsx)(f.A, {
              children: (0, ee.jsx)(b.A, {
                colSpan: 8,
                sx: { py: 0 },
                children: (0, ee.jsx)(oe.A, {
                  in: G,
                  timeout: 'auto',
                  unmountOnExit: !0,
                  children: (0, ee.jsxs)(A.A, {
                    variant: 'outlined',
                    sx: { borderRadius: 1.5, my: 2, backgroundColor: '#F8F9FB' },
                    children: [
                      (0, ee.jsxs)(x.A, {
                        direction: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        mb: 2,
                        p: 2,
                        children: [
                          (0, ee.jsxs)(a.A, {
                            variant: 'h6',
                            children: [
                              'Sub Contents (',
                              null === s || void 0 === s ? void 0 : s.length,
                              ')',
                            ],
                          }),
                          (0, ee.jsx)(C.A, {
                            variant: 'contained',
                            onClick: () => k(!0),
                            children: 'New',
                          }),
                        ],
                      }),
                      (null === s || void 0 === s ? void 0 : s.length) > 0 &&
                        (0, ee.jsxs)(m.A, {
                          size: 'small',
                          children: [
                            (0, ee.jsx)(se.A, {
                              children: (0, ee.jsxs)(f.A, {
                                children: [
                                  (0, ee.jsx)(b.A, { children: 'No' }),
                                  (0, ee.jsx)(b.A, { children: 'Content Title' }),
                                  (0, ee.jsx)(b.A, { children: 'Description' }),
                                  (0, ee.jsx)(b.A, { children: 'Materials' }),
                                  (0, ee.jsx)(b.A, { children: 'Status' }),
                                  (0, ee.jsx)(b.A, { children: ' ' }),
                                ],
                              }),
                            }),
                            (0, ee.jsx)(_.A, {
                              children: s.map((e, i) => {
                                var n;
                                return (0, ee.jsxs)(
                                  f.A,
                                  {
                                    children: [
                                      console.log(e),
                                      (0, ee.jsx)(b.A, { children: i + 1 }),
                                      (0, ee.jsx)(b.A, { align: 'left', children: e.title }),
                                      (0, ee.jsx)(b.A, {
                                        align: 'left',
                                        children: (0, te.Ay)(e.description),
                                      }),
                                      (0, ee.jsx)(b.A, {
                                        align: 'center',
                                        children: (0, ee.jsxs)(x.A, {
                                          direction: 'row',
                                          alignItems: 'center',
                                          spacing: 1,
                                          children: [
                                            (null === e || void 0 === e ? void 0 : e.is_youtube) &&
                                              (0, ee.jsx)(ae.A, { sx: { color: 'red' } }),
                                            (null === e || void 0 === e ? void 0 : e.is_pdf) &&
                                              (0, ee.jsx)(u.A, {
                                                component: 'img',
                                                src: '/assets/icons/files/ic_pdf.svg',
                                                sx: { width: 22, height: 22 },
                                              }),
                                            (null === e ||
                                            void 0 === e ||
                                            null === (n = e.training_pdf_url) ||
                                            void 0 === n
                                              ? void 0
                                              : n.length) > 0 &&
                                              (0, ee.jsx)(u.A, {
                                                component: 'img',
                                                src: xe,
                                                sx: { width: 22, height: 22 },
                                              }),
                                          ],
                                        }),
                                      }),
                                      (0, ee.jsxs)(b.A, {
                                        align: 'left',
                                        children: [
                                          (0, ee.jsx)(R.A, {
                                            checked:
                                              null === e || void 0 === e ? void 0 : e.is_active,
                                            onChange: (i) =>
                                              $(0, !(null !== e && void 0 !== e && e.is_active), e),
                                          }),
                                          (0, ee.jsx)(a.A, {
                                            variant: 'caption',
                                            children:
                                              null !== e && void 0 !== e && e.is_active
                                                ? 'Published'
                                                : 'Draft',
                                          }),
                                        ],
                                      }),
                                      (0, ee.jsxs)(b.A, {
                                        align: 'left',
                                        sx: {
                                          display: 'flex',
                                          justifyContent: 'space-between',
                                          alignItems: 'center',
                                        },
                                        children: [
                                          (0, ee.jsx)(y.A, {
                                            color: M.open ? 'inherit' : 'default',
                                            onClick: (i) => {
                                              return (n = e), q(i.currentTarget), void O(n);
                                              var n;
                                            },
                                            children: (0, ee.jsx)(U.A, {
                                              icon: 'eva:more-vertical-fill',
                                            }),
                                          }),
                                          (0, ee.jsxs)(ve.A, {
                                            open: Boolean(N),
                                            anchorEl: N,
                                            onClose: L,
                                            arrow: 'right-top',
                                            sx: { width: 160 },
                                            children: [
                                              (0, ee.jsx)(P.A, {
                                                title: Q ? 'Edit' : 'You do not have permission',
                                                children: (0, ee.jsxs)(ce.A, {
                                                  onClick: () => {
                                                    return Q && ((e = Y), k(!0), void T(e));
                                                    var e;
                                                  },
                                                  sx: {
                                                    color: 'text.primary',
                                                    pointerEvents: Q ? 'auto' : 'none',
                                                  },
                                                  children: [
                                                    (0, ee.jsx)(U.A, { icon: 'solar:pen-bold' }),
                                                    'Edit',
                                                  ],
                                                }),
                                              }),
                                              (0, ee.jsx)(c.A, { sx: { borderStyle: 'dashed' } }),
                                              (0, ee.jsx)(P.A, {
                                                title: Z ? 'Delete' : 'You do not have permission',
                                                children: (0, ee.jsxs)(ce.A, {
                                                  onClick: () => Z && X(Y),
                                                  sx: {
                                                    color: 'error.main',
                                                    pointerEvents: Z ? 'auto' : 'none',
                                                  },
                                                  children: [
                                                    (0, ee.jsx)(U.A, {
                                                      icon: 'solar:trash-bin-trash-bold',
                                                    }),
                                                    'Delete',
                                                  ],
                                                }),
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  },
                                  i
                                );
                              }),
                            }),
                          ],
                        }),
                    ],
                  }),
                }),
              }),
            }),
            (0, ee.jsx)(he.A, {
              open: K.value,
              onClose: K.onFalse,
              title: 'Delete',
              onConfirmClick: () => {
                X(n);
              },
              content: `Are you sure you want to delete ${null === W || void 0 === W ? void 0 : W.title}?`,
            }),
          ],
        });
      }
      function me(e) {
        var i, n;
        let { CourseDetails: s } = e;
        const d = (0, F.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          c = (0, l.wA)(),
          u = (0, o.g)(),
          [v, h] = (0, t.useState)([]),
          [p, g] = (0, t.useState)(''),
          [j, T] = (0, t.useState)(!1),
          [W, E] = (0, t.useState)({}),
          {
            loading: B,
            contents: M,
            createdContent: Y,
          } = (0, l.d4)((e) => ({
            loading: e.content.loading,
            contents: e.content.contents,
            createdContent: e.content.createdContent,
          })),
          O = null === M || void 0 === M ? void 0 : M.total,
          R = null === s || void 0 === s ? void 0 : s.is_academy_course;
        (0, t.useEffect)(() => {
          h(null === M || void 0 === M ? void 0 : M.contents);
        }, [M]),
          (0, t.useEffect)(() => {
            const e = {
              page: d.page + 1,
              limit: d.rowsPerPage,
              courseId: u.id,
              search: p,
              dispatch: c,
            };
            c((0, D.wv)(e));
          }, [c, d.page, d.rowsPerPage, u.id, p, j]);
        const N = [
          { id: '', label: 'No.' },
          { id: 'title', label: 'Title' },
          { id: 'subcontent', label: 'Sub Contents' },
          { id: 'materials', label: 'Materials' },
          { id: 'is_free', label: 'Status' },
          { id: 'action', label: 'Action' },
          { id: '', label: '' },
        ];
        if (!R) {
          const e = N.findIndex((e) => 'materials' === e.id);
          N.splice(e, 0, { id: 'subscription', label: 'Subscription' });
        }
        return (0, ee.jsxs)(r.A, {
          sx: { p: 3 },
          children: [
            j &&
              (0, ee.jsx)(ne, {
                isUpdate: W,
                setOpenContentId: E,
                setOpen: T,
                open: j,
                isAcademyCourse: R,
              }),
            (0, ee.jsxs)(x.A, {
              direction: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              sx: { mb: 2 },
              children: [
                (0, ee.jsxs)(a.A, {
                  variant: 'h6',
                  children: [
                    'Contents (',
                    (null === v || void 0 === v ? void 0 : v.length) || 0,
                    ')',
                  ],
                }),
                (0, ee.jsx)(C.A, {
                  variant: 'contained',
                  color: 'inherit',
                  sx: { width: '181px', height: '36px' },
                  onClick: () => T(!0),
                  startIcon: (0, ee.jsx)(U.A, { icon: 'eva:plus-fill' }),
                  children: 'New Content',
                }),
              ],
            }),
            (0, ee.jsx)(w.A, {
              fullWidth: !0,
              onChange: (e) => {
                g(e.target.value);
              },
              placeholder: 'Search a Content',
              size: 'small',
              InputProps: {
                startAdornment: (0, ee.jsx)(S.A, {
                  position: 'start',
                  children: (0, ee.jsx)(U.A, {
                    icon: 'eva:search-fill',
                    sx: { color: 'text.disabled' },
                  }),
                }),
              },
              sx: { maxWidth: 250, height: 40, mb: 2 },
            }),
            (0, ee.jsx)(r.A, {
              sx: { border: '1px solid #DDE0E3' },
              children: (0, ee.jsxs)(I.A, {
                sx: { position: 'relative', overflow: 'unset' },
                children: [
                  (0, ee.jsx)(F.Uv, {
                    dense: d.dense,
                    numSelected: null === (i = d.selected) || void 0 === i ? void 0 : i.length,
                    rowCount: null === v || void 0 === v ? void 0 : v.length,
                    onSelectAllRows: (e) => {
                      d.onSelectAllRows(
                        e,
                        v.map((e) => e.id)
                      );
                    },
                    action: (0, ee.jsxs)(x.A, {
                      direction: 'row',
                      children: [
                        (0, ee.jsx)(P.A, {
                          title: 'Sent',
                          children: (0, ee.jsx)(y.A, {
                            color: 'primary',
                            children: (0, ee.jsx)(U.A, { icon: 'iconamoon:send-fill' }),
                          }),
                        }),
                        (0, ee.jsx)(P.A, {
                          title: 'Download',
                          children: (0, ee.jsx)(y.A, {
                            color: 'primary',
                            children: (0, ee.jsx)(U.A, { icon: 'eva:download-outline' }),
                          }),
                        }),
                        (0, ee.jsx)(P.A, {
                          title: 'Print',
                          children: (0, ee.jsx)(y.A, {
                            color: 'primary',
                            children: (0, ee.jsx)(U.A, { icon: 'solar:printer-minimalistic-bold' }),
                          }),
                        }),
                        (0, ee.jsx)(P.A, {
                          title: 'Delete',
                          children: (0, ee.jsx)(y.A, {
                            color: 'primary',
                            children: (0, ee.jsx)(U.A, { icon: 'solar:trash-bin-trash-bold' }),
                          }),
                        }),
                      ],
                    }),
                  }),
                  (0, ee.jsx)(k.A, {
                    children: (0, ee.jsxs)(m.A, {
                      size: d.dense ? 'small' : 'medium',
                      sx: { minWidth: 800 },
                      children: [
                        (0, ee.jsx)(F.er, {
                          order: d.order,
                          orderBy: d.orderBy,
                          headLabel: N,
                          rowCount: null === v || void 0 === v ? void 0 : v.length,
                          numSelected:
                            null === (n = d.selected) || void 0 === n ? void 0 : n.length,
                          onSort: d.onSort,
                        }),
                        B &&
                          (0, ee.jsx)(_.A, {
                            children: (0, ee.jsx)(f.A, {
                              children: (0, ee.jsx)(b.A, {
                                align: 'center',
                                colSpan: 12,
                                sx: { py: 3 },
                                children: (0, ee.jsx)(A.A, {
                                  sx: { textAlign: 'center' },
                                  children: (0, ee.jsx)(z.A, { color: 'warning' }),
                                }),
                              }),
                            }),
                          }),
                        (0, ee.jsx)(_.A, {
                          children: (v || []).map((e, i) =>
                            (0, ee.jsx)(
                              je,
                              {
                                createdContent: Y,
                                row: null === e || void 0 === e ? void 0 : e.mainContent,
                                index: i,
                                page: d.page + 1,
                                rowsPerPage: d.rowsPerPage || 5,
                                subContents: null === e || void 0 === e ? void 0 : e.subContents,
                                setTableData: h,
                                setOpenCreateContentDialog: T,
                                setOpenContentId: E,
                                isAcademyCourse: R,
                              },
                              i
                            )
                          ),
                        }),
                        (0, ee.jsx)(F.Sm, {
                          title: 'Contents',
                          notFound: !(null !== v && void 0 !== v && v.length),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            }),
            ' ',
            (0, ee.jsx)(F.We, {
              count: O || 0,
              page: d.page,
              rowsPerPage: d.rowsPerPage,
              onPageChange: d.onChangePage,
              onRowsPerPageChange: d.onChangeRowsPerPage,
              dense: d.dense,
              onChangeDense: d.onChangeDense,
              identifier: 'admin-contents',
            }),
          ],
        });
      }
      function Ae() {
        var e, i, n;
        const m = (0, g.Mp)(),
          A = (0, o.g)(),
          f = (0, l.wA)(),
          { CourseDetails: b } = (0, l.d4)((e) => ({
            loading: e.Course.loading,
            CourseDetails: e.Course.courseDetails,
          }));
        return (
          (0, t.useEffect)(() => {
            const e = { courseId: A.id, dispatch: f };
            f((0, h.qW)(e));
          }, [f, A.id]),
          (0, ee.jsxs)(s.A, {
            maxWidth: !m.themeStretch && 'xl',
            children: [
              (0, ee.jsx)(j.A, {
                heading: 'Course',
                links: [{ name: 'Course', href: v.f.dashboard.course }, { name: 'Course Details' }],
                sx: { mb: { xs: 3, md: 5 } },
              }),
              (0, ee.jsxs)(d.Ay, {
                container: !0,
                spacing: 3,
                children: [
                  (0, ee.jsx)(d.Ay, {
                    item: !0,
                    xs: 12,
                    md: 8,
                    children: (0, ee.jsxs)(r.A, {
                      sx: { p: 3, height: '100%' },
                      children: [
                        (0, ee.jsx)(a.A, {
                          sx: { fontSize: '20px' },
                          gutterBottom: !0,
                          children: null === b || void 0 === b ? void 0 : b.title,
                        }),
                        (0, ee.jsx)(a.A, {
                          variant: 'body2',
                          sx: { fontSize: '14px', lineHeight: '150%' },
                          mb: 3,
                          children: null === b || void 0 === b ? void 0 : b.description,
                        }),
                        (0, ee.jsx)(c.A, { sx: { my: 2 } }),
                        (0, ee.jsxs)(u.A, {
                          children: [
                            (0, ee.jsxs)(x.A, {
                              direction: 'row',
                              alignItems: 'center',
                              spacing: 6.5,
                              children: [
                                (0, ee.jsx)(a.A, {
                                  variant: 'subtitle1',
                                  sx: { color: '#637381', fontSize: '12px' },
                                  fontWeight: 600,
                                  children: 'Grades:',
                                }),
                                (0, ee.jsx)(x.A, {
                                  direction: 'row',
                                  spacing: 1,
                                  flexWrap: 'wrap',
                                  children:
                                    (null === b ||
                                    void 0 === b ||
                                    null === (e = b.grades) ||
                                    void 0 === e
                                      ? void 0
                                      : e.length) > 0
                                      ? b.grades.map((e, i) =>
                                          (0, ee.jsx)(p.A, { children: e.title })
                                        )
                                      : (0, ee.jsx)(a.A, {
                                          variant: 'body2',
                                          color: 'text.secondary',
                                          children: 'No grades available',
                                        }),
                                }),
                              ],
                            }),
                            (0, ee.jsxs)(x.A, {
                              direction: 'row',
                              alignItems: 'center',
                              spacing: 4,
                              mt: 2,
                              children: [
                                (0, ee.jsx)(a.A, {
                                  variant: 'subtitle1',
                                  sx: { color: '#637381', fontSize: '12px' },
                                  fontWeight: 600,
                                  children: 'Categories:',
                                }),
                                (0, ee.jsx)(x.A, {
                                  direction: 'row',
                                  spacing: 1,
                                  flexWrap: 'wrap',
                                  children:
                                    (null === b ||
                                    void 0 === b ||
                                    null === (i = b.categories) ||
                                    void 0 === i
                                      ? void 0
                                      : i.length) > 0
                                      ? b.categories.map((e, i) =>
                                          (0, ee.jsx)(p.A, { children: e.title })
                                        )
                                      : (0, ee.jsx)(a.A, {
                                          variant: 'body2',
                                          color: 'text.secondary',
                                          children: 'No categories available',
                                        }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, ee.jsx)(d.Ay, {
                    item: !0,
                    xs: 12,
                    md: 4,
                    children: (0, ee.jsxs)(r.A, {
                      sx: { p: 2, height: '100%' },
                      children: [
                        (0, ee.jsxs)(x.A, {
                          direction: 'row',
                          justifyContent: 'space-between',
                          spacing: 3,
                          mt: 1,
                          children: [
                            (0, ee.jsx)(a.A, {
                              variant: 'subtitle1',
                              sx: { fontSize: '12px', color: '#637381' },
                              fontWeight: 600,
                              mb: 1,
                              children: 'Course Type :',
                            }),
                            (0, ee.jsx)(p.A, {
                              color:
                                null !== b && void 0 !== b && b.is_academy_course
                                  ? 'info'
                                  : 'warning',
                              children:
                                null !== b && void 0 !== b && b.is_academy_course
                                  ? 'Academy'
                                  : 'Lab Model',
                            }),
                          ],
                        }),
                        !(null !== b && void 0 !== b && b.is_academy_course) &&
                          (0, ee.jsxs)(x.A, {
                            direction: 'row',
                            justifyContent: 'space-between',
                            spacing: 3,
                            mt: 2,
                            children: [
                              (0, ee.jsx)(a.A, {
                                variant: 'subtitle1',
                                sx: { fontSize: '12px', color: '#637381' },
                                mb: 1,
                                children: 'Lab Model :',
                              }),
                              (0, ee.jsx)(a.A, {
                                sx: { fontWeight: 400, fontSize: '12px', color: '#637381' },
                                children:
                                  null === b ||
                                  void 0 === b ||
                                  null === (n = b.lab_model) ||
                                  void 0 === n
                                    ? void 0
                                    : n.title,
                              }),
                            ],
                          }),
                        (null === b || void 0 === b ? void 0 : b.is_academy_course) &&
                          (0, ee.jsxs)(ee.Fragment, {
                            children: [
                              (0, ee.jsxs)(x.A, {
                                direction: 'row',
                                justifyContent: 'space-between',
                                spacing: 3,
                                mt: 2,
                                children: [
                                  (0, ee.jsx)(a.A, {
                                    variant: 'subtitle1',
                                    sx: { fontSize: '12px', color: '#637381' },
                                    mb: 1,
                                    children: 'Payment Type :',
                                  }),
                                  (0, ee.jsx)(p.A, {
                                    color: 'success',
                                    children:
                                      null !== b && void 0 !== b && b.course_type
                                        ? b.course_type.charAt(0).toUpperCase() +
                                          b.course_type.slice(1).toLowerCase()
                                        : '',
                                  }),
                                  ' ',
                                ],
                              }),
                              (0, ee.jsxs)(x.A, {
                                direction: 'row',
                                justifyContent: 'space-between',
                                spacing: 3,
                                mt: 2,
                                children: [
                                  (0, ee.jsx)(a.A, {
                                    variant: 'subtitle1',
                                    sx: { fontSize: '12px', color: '#637381' },
                                    mb: 1,
                                    children: 'Price :',
                                  }),
                                  null !== b && void 0 !== b && b.offer_price
                                    ? (0, ee.jsxs)(a.A, {
                                        sx: { fontWeight: 400, fontSize: '12px', color: '#637381' },
                                        children: [
                                          (0, ee.jsxs)('del', {
                                            children: [
                                              ' \u20b9 ',
                                              null === b || void 0 === b ? void 0 : b.price,
                                            ],
                                          }),
                                          '\xa0 \u20b9 ',
                                          null === b || void 0 === b ? void 0 : b.offer_price,
                                        ],
                                      })
                                    : (0, ee.jsxs)(a.A, {
                                        sx: { fontWeight: 400, fontSize: '12px', color: '#637381' },
                                        children: [
                                          '\u20b9 ',
                                          null === b || void 0 === b ? void 0 : b.price,
                                        ],
                                      }),
                                ],
                              }),
                            ],
                          }),
                      ],
                    }),
                  }),
                ],
              }),
              (0, ee.jsx)(u.A, { sx: { mt: 3 }, children: (0, ee.jsx)(me, { CourseDetails: b }) }),
            ],
          })
        );
      }
    },
    50402: (e, i, n) => {
      n.d(i, { A: () => c });
      n(65043);
      var t = n(38246),
        o = n(83462),
        l = n(4219),
        s = n(35316),
        d = n(29347),
        r = n(49633),
        a = n(70579);
      function c(e) {
        let {
          open: i,
          setOpen: n,
          onClose: c,
          content: u,
          onConfirmClick: x,
          title: v,
          loading: h,
        } = e;
        return (0, a.jsxs)(o.A, {
          open: i,
          onClose: c,
          'aria-labelledby': 'confirm-dialog-title',
          maxWidth: 'sm',
          fullWidth: !0,
          children: [
            (0, a.jsx)(l.A, { id: 'confirm-dialog-title', children: v || 'Confirm Action' }),
            (0, a.jsx)(s.A, { children: u || 'Are you sure you want to proceed' }),
            (0, a.jsxs)(d.A, {
              children: [
                (0, a.jsx)(r.A, { onClick: c, children: 'Cancel' }),
                (0, a.jsx)(t.A, {
                  loading: h,
                  onClick: x,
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
//# sourceMappingURL=8156.4b6b3d63.chunk.js.map
