'use strict';
(self.webpackChunkstem_xpert = self.webpackChunkstem_xpert || []).push([
  [1979],
  {
    74119: (e, i, l) => {
      l.d(i, { h: () => f });
      var t = l(65043),
        s = l(79456),
        o = l(33155),
        n = l(63471),
        r = l(94496),
        d = l(74600),
        a = l(49633),
        c = l(97334),
        u = l(26487),
        p = l(96446),
        x = l(71716),
        h = l(94289),
        v = l(75869),
        m = l(13909),
        g = l(77105),
        b = l(69039),
        j = l(70579);
      const f = (e) => {
        let {
          title: i,
          uploadUrl: l,
          deleteUrl: f,
          setImagesPreview: A,
          imagesPreview: _,
          isMultiple: y,
          theme: w,
          onChangeUpdate: C,
          isUpdate: S,
          width: I,
        } = e;
        const k = (0, s.wA)(),
          P = f || '/file/admin/delete',
          [M, z] = (0, t.useState)(''),
          [q, L] = (0, t.useState)({ status: !1, id: '' });
        console.log(q);
        const [D, T] = (0, t.useState)(!1);
        console.log(w);
        const F = (e) => {
            var i;
            T(!0);
            const l = e,
              { size: t, sizeInKb: s } = (function (e) {
                const i = parseInt(Math.floor(Math.log(e) / Math.log(1024)), 10);
                return 0 === e
                  ? '0 Byte'
                  : {
                      size: `${Math.round(e / 1024 ** i, 2)} ${['Bytes', 'KB', 'MB', 'GB', 'TB'][i]}`,
                      sizeInKb: Math.round(e / 1024),
                    };
              })(null === (i = l[0]) || void 0 === i ? void 0 : i.size);
            s >= 4096 ? z(`${t} file size is too large - Max Limit 4MB`) : (z(''), U(l)), T(!1);
          },
          U = (e) => {
            e.forEach((e) => {
              const i = new FileReader();
              (i.onload = async () => {
                if (2 === i.readyState)
                  try {
                    T(!0);
                    const e = await (0, m.bE)('/file/admin/upload', { file: i.result });
                    e &&
                      (A([..._, e]),
                      k((0, b.P)({ type: 'success', message: 'Uploaded SuccessFully' })),
                      T(!1));
                  } catch (e) {
                    T(!1), k((0, b.P)({ type: 'error', message: 'Upload Fail' }));
                  }
              }),
                i.readAsDataURL(e);
            });
          },
          { getRootProps: B, getInputProps: R } = (0, o.VB)({ multiple: !1, onDrop: F }),
          E = async (e) => {
            try {
              L({ status: !0, id: e });
              const i = await (0, m.bE)(P, { public_id: e });
              'ok' === (null === i || void 0 === i ? void 0 : i.result) ||
              'not found' === (null === i || void 0 === i ? void 0 : i.result) ||
              'File deleted successfully' === (null === i || void 0 === i ? void 0 : i.message)
                ? (A(null === _ || void 0 === _ ? void 0 : _.filter((i) => i.public_id !== e)),
                  k((0, b.P)({ type: 'success', message: 'File removed' })))
                : k((0, b.P)({ type: 'error', message: 'File delete fail, try again' })),
                L({ status: !1, id: e }),
                S && C && C(e, 'remove');
            } catch (i) {
              L({ status: !1, id: e }),
                k((0, b.P)({ type: 'error', message: 'File delete fail, try again' }));
            }
          };
        return (0, j.jsxs)('div', {
          children: [
            !y && (null === _ || void 0 === _ ? void 0 : _.length) >= 1
              ? ''
              : (0, j.jsxs)(j.Fragment, {
                  children: [
                    'standard' === (null === w || void 0 === w ? void 0 : w.type) &&
                      (0, j.jsx)(g.BF, {
                        handleRemoveImage: () => {
                          var e;
                          return E(null === (e = _[0]) || void 0 === e ? void 0 : e.public_id);
                        },
                        imagesPreview: _,
                        name: '',
                        maxSize: 4194304,
                        onDrop: (e) => {
                          F(e), null === w || void 0 === w || w.handleDrop(e);
                        },
                        helperText: (0, j.jsxs)(r.A, {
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
                            (0, j.jsx)('br', {}),
                            ' max size of ',
                            (0, h.tm)(4194304),
                          ],
                        }),
                      }),
                    'basic' === (null === w || void 0 === w ? void 0 : w.type) &&
                      (0, j.jsxs)('div', {
                        ...B(),
                        children: [
                          (0, j.jsx)('input', { ...R() }),
                          (0, j.jsxs)(d.A, {
                            flexDirection: 'row',
                            alignItems: 'center',
                            children: [
                              (0, j.jsxs)(a.A, {
                                variant: 'outlined',
                                color: 'inherit',
                                sx: { color: 'gray', width: I || '200px' },
                                children: [
                                  i || 'Select File',
                                  ' ',
                                  D && (0, j.jsx)(c.A, { size: 14, sx: { mx: 1 } }),
                                ],
                              }),
                              M &&
                                (0, j.jsx)(u.A, {
                                  sx: { mx: 1 },
                                  label: M,
                                  color: 'error',
                                  variant: 'outlined',
                                }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
            'basic' === (null === w || void 0 === w ? void 0 : w.type) &&
              (null === _ || void 0 === _ ? void 0 : _.length) >= 1 &&
              (0, j.jsx)(d.A, {
                flexDirection: 'column',
                children:
                  null === _ || void 0 === _
                    ? void 0
                    : _.map((e, i) =>
                        (0, j.jsxs)(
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
                              (0, j.jsxs)(d.A, {
                                direction: 'row',
                                alignItems: 'center',
                                children: [
                                  (0, j.jsx)('img', {
                                    alt: null === e || void 0 === e ? void 0 : e.public_id,
                                    src: v,
                                    style: {
                                      width: '80px',
                                      height: '60px',
                                      objectFit: 'contain',
                                      filter:
                                        null !== q &&
                                        void 0 !== q &&
                                        q.status &&
                                        (null === q || void 0 === q ? void 0 : q.id) ===
                                          (null === e || void 0 === e ? void 0 : e.public_id)
                                          ? 'grayscale(1)'
                                          : 'none',
                                    },
                                  }),
                                  (0, j.jsx)(p.A, {
                                    sx: { display: 'flex', flexWrap: 'wrap', width: '30px' },
                                    children: (0, j.jsx)(r.A, {
                                      sx: { fontSize: '12px' },
                                      children: null === e || void 0 === e ? void 0 : e.url,
                                    }),
                                  }),
                                ],
                              }),
                              null !== q &&
                              void 0 !== q &&
                              q.status &&
                              (null === q || void 0 === q ? void 0 : q.id) ===
                                (null === e || void 0 === e ? void 0 : e.public_id)
                                ? (0, j.jsx)(c.A, { size: 14, sx: { mx: 1 } })
                                : (0, j.jsx)(x.A, {
                                    onClick: () =>
                                      E(null === e || void 0 === e ? void 0 : e.public_id),
                                    color: 'error',
                                    sx: { width: 30, height: 30, mx: 1 },
                                    children: (0, j.jsx)(n.A, { fontSize: 'small' }),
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
      f.defaultProps = { theme: { type: 'basic' } };
    },
    31979: (e, i, l) => {
      l.r(i), l.d(i, { default: () => me });
      var t = l(86178),
        s = l.n(t),
        o = l(65043),
        n = l(79456),
        r = l(36631),
        d = l(74600),
        a = l(94496),
        c = l(49633),
        u = l(12110),
        p = l(79650),
        x = l(71806),
        h = l(73460),
        v = l(68738),
        m = l(39652),
        g = l(8555),
        b = l(97334),
        j = l(71716),
        f = l(30743),
        A = l(73329),
        _ = l(77804),
        y = l(53536),
        w = l(62378),
        C = l(69805),
        S = l(75618),
        I = l(7805),
        k = l(89665),
        P = l(63404),
        M = l(50402),
        z = l(80899),
        q = l(18403),
        L = l(24858),
        D = l(38246),
        T = l(39336),
        F = l(26240),
        U = l(30344),
        B = l(83462),
        R = l(4219),
        E = l(35316),
        O = l(71861),
        Y = l(96446),
        $ = l(45376),
        N = l(67784),
        V = l(29347),
        W = l(97352),
        H = l(5113),
        K = l(87410),
        X = l(77105),
        J = l(94304),
        Q = l(69039),
        G = l(35451),
        Z = l(74119),
        ee = l(94814),
        ie = l(26353),
        le = l(9109),
        te = l(5201),
        se = l(77739),
        oe = l(59229),
        ne = l(88887),
        re = l(70074),
        de = l(40846),
        ae = l(70579);
      const ce = function (e) {
        let { isUpdateMaterial: i, setIsUpdateMaterial: l } = e;
        const t = (0, n.wA)(),
          s = z
            .Ik()
            .shape({
              title: z.Yj().required('Title is required'),
              description: z.Yj(),
              video_url: z.Yj(),
            }),
          r = null === i || void 0 === i ? void 0 : i.data,
          [a, u] = (0, o.useState)([]),
          p = {
            title: null === r || void 0 === r ? void 0 : r.title,
            description: null === r || void 0 === r ? void 0 : r.description,
            video_url: null === r || void 0 === r ? void 0 : r.video_url,
          };
        (0, o.useEffect)(() => {
          null !== r &&
            void 0 !== r &&
            r._id &&
            u((null === r || void 0 === r ? void 0 : r.pdf_url) || []);
        }, [r]);
        const x = (0, L.mN)({ resolver: (0, q.t)(s), defaultValues: p }),
          {
            handleSubmit: h,
            formState: { isSubmitting: v },
          } = x,
          m = () => {
            l({ status: !1, data: {} });
          },
          g = h(async (e) => {
            var i;
            const l = {
              state: {
                ...e,
                lab_model:
                  null === r || void 0 === r || null === (i = r.lab_model) || void 0 === i
                    ? void 0
                    : i._id,
                pdf_url: a,
              },
              supportMaterialId: null === r || void 0 === r ? void 0 : r._id,
              dispatch: t,
              handleClose: m,
            };
            t((0, G.ec)(l));
          }),
          b = !(null === r || void 0 === r || !r._id);
        return (0, ae.jsx)('div', {
          children: (0, ae.jsx)(Y.A, {
            sx: { py: 1 },
            children: (0, ae.jsx)(X.Ay, {
              methods: x,
              onSubmit: g,
              children: (0, ae.jsx)(d.A, {
                divider: (0, ae.jsx)(T.A, { flexItem: !0, sx: { borderStyle: 'dashed' } }),
                spacing: 2.5,
                children: (0, ae.jsxs)(d.A, {
                  alignItems: 'flex-end',
                  p: 2,
                  py: 3,
                  borderRadius: 2,
                  sx: { backgroundColor: '#f3f3f3bd' },
                  children: [
                    (0, ae.jsxs)(d.A, {
                      direction: 'row',
                      spacing: 3,
                      mb: 3,
                      lg: 3,
                      sx: { width: '100%' },
                      children: [
                        (0, ae.jsx)(X.o3, {
                          size: 'small',
                          name: 'title',
                          label: 'Title',
                          required: !0,
                          InputLabelProps: { shrink: !0 },
                        }),
                        (0, ae.jsx)(X.o3, {
                          name: 'video_url',
                          type: 'text',
                          placeholder: 'Youtube Video Id',
                          label: 'Youtube Video Id',
                          size: 'small',
                        }),
                      ],
                    }),
                    (0, ae.jsxs)(d.A, {
                      direction: 'row',
                      spacing: 3,
                      mb: 3,
                      width: '100%',
                      children: [
                        (0, ae.jsx)(X.o3, {
                          size: 'small',
                          name: 'description',
                          label: 'Description',
                          InputLabelProps: { shrink: !0 },
                          multiline: !0,
                          rows: 4,
                        }),
                        (0, ae.jsx)(d.A, {
                          sx: { width: '100%' },
                          children: (0, ae.jsx)(Z.h, {
                            uploadUrl: '/stemxpert',
                            setImagesPreview: (e) => {
                              u(e);
                            },
                            imagesPreview: a,
                            title: 'Upload Pdf',
                            onChangeUpdate: (e, i, l) => {
                              if ('remove' === i) {
                                const i =
                                  null === a || void 0 === a
                                    ? void 0
                                    : a.filter(
                                        (i) =>
                                          (null === i || void 0 === i ? void 0 : i.public_id) !== e
                                      );
                                if (e) {
                                  var s;
                                  const e = {
                                    state: {
                                      ...r,
                                      lab_model:
                                        null === r ||
                                        void 0 === r ||
                                        null === (s = r.lab_model) ||
                                        void 0 === s
                                          ? void 0
                                          : s._id,
                                      pdf_url:
                                        (null === i || void 0 === i ? void 0 : i.length) > 0
                                          ? i
                                          : [],
                                    },
                                    supportMaterialId: null === r || void 0 === r ? void 0 : r._id,
                                    dispatch: t,
                                  };
                                  t((0, G.ec)(e));
                                }
                              }
                            },
                            isUpdate: b,
                            imageSize: 4,
                          }),
                        }),
                      ],
                    }),
                    (0, ae.jsxs)(d.A, {
                      sx: {
                        display: 'flex',
                        direction: 'row',
                        alignItems: 'center',
                        justifyContent: 'end',
                        mt: 2,
                      },
                      spacing: 2,
                      direction: 'row',
                      children: [
                        (0, ae.jsx)(c.A, {
                          size: 'small',
                          variant: 'outlined',
                          color: 'inherit',
                          sx: { flexShrink: 0 },
                          type: 'button',
                          onClick: m,
                          children: 'Cancel',
                        }),
                        (0, ae.jsx)(c.A, {
                          size: 'small',
                          variant: 'outlined',
                          color: 'primary',
                          sx: { flexShrink: 0 },
                          type: 'submit',
                          loading: v,
                          children: 'Update Support Material',
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          }),
        });
      };
      function ue(e) {
        var i, l, t, s, r, a, u, p, x;
        let { material: h, onDelete: v, sx: m, ...b } = e;
        const f = (0, ne.Q)('up', 'sm'),
          A = (0, de.f)(),
          y = (0, n.wA)(),
          w = (0, oe.C)(),
          C = (0, oe.C)(),
          [S, I] = (0, o.useState)({ status: !1, data: {} }),
          k = (0, ae.jsxs)(Y.A, {
            sx: {
              top: 0,
              right: 8,
              position: 'absolute',
              display: 'flex',
              alignItems: 'center',
              ...(f && { flexShrink: 0, position: 'unset' }),
            },
            children: [
              h &&
                (null === h || void 0 === h || null === (i = h.pdf_url) || void 0 === i
                  ? void 0
                  : i.length) > 0 &&
                (null === h ||
                void 0 === h ||
                null === (l = h.pdf_url) ||
                void 0 === l ||
                null === (t = l[0]) ||
                void 0 === t
                  ? void 0
                  : t._id) &&
                (0, ae.jsx)(se.A, {
                  title: 'PDF available, view pdf',
                  children: (0, ae.jsx)('a', {
                    href:
                      null === h ||
                      void 0 === h ||
                      null === (s = h.pdf_url) ||
                      void 0 === s ||
                      null === (r = s[0]) ||
                      void 0 === r
                        ? void 0
                        : r.url,
                    target: '_blank',
                    rel: 'noreferrer',
                    download:
                      null === h ||
                      void 0 === h ||
                      null === (a = h.pdf_url) ||
                      void 0 === a ||
                      null === (u = a[0]) ||
                      void 0 === u
                        ? void 0
                        : u.url,
                    children: (0, ae.jsx)(te.A, {
                      sx: { mr: 1.5, cursor: 'pointer' },
                      fontSize: 'medium',
                      color: 'warning',
                    }),
                  }),
                }),
              h &&
                (null === h || void 0 === h ? void 0 : h.video_url) &&
                (0, ae.jsx)(se.A, {
                  title: 'Video available',
                  children: (0, ae.jsx)('a', {
                    href: `https://www.youtube.com/watch?v=${null === h || void 0 === h ? void 0 : h.video_url}`,
                    target: '_blank',
                    rel: 'noreferrer',
                    download:
                      null === h ||
                      void 0 === h ||
                      null === (p = h.video_url) ||
                      void 0 === p ||
                      null === (x = p[0]) ||
                      void 0 === x
                        ? void 0
                        : x.url,
                    children: (0, ae.jsx)(le.A, {
                      sx: { cursor: 'pointer', mr: 1.5 },
                      fontSize: 'medium',
                      color: 'error',
                    }),
                  }),
                }),
              (0, ae.jsx)(j.A, {
                color: A.open ? 'inherit' : 'default',
                onClick: A.onOpen,
                children: (0, ae.jsx)(_.A, { icon: 'eva:more-vertical-fill' }),
              }),
            ],
          }),
          P = (0, ae.jsx)(ie.A, {
            onClick: w.onTrue,
            primary: null === h || void 0 === h ? void 0 : h.title,
            secondary: null === h || void 0 === h ? void 0 : h.description,
            primaryTypographyProps: { noWrap: !0, typography: 'subtitle2' },
            secondaryTypographyProps: {
              mt: 0.5,
              component: 'span',
              alignItems: 'center',
              typography: 'caption',
              color: 'text.disabled',
              display: 'inline-flex',
            },
          });
        return (0, ae.jsxs)(ae.Fragment, {
          children: [
            (0, ae.jsxs)(d.A, {
              component: g.A,
              variant: 'outlined',
              spacing: 1,
              direction: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'unset', sm: 'center' },
              sx: {
                borderRadius: 2,
                bgcolor: 'unset',
                cursor: 'pointer',
                position: 'relative',
                p: { xs: 2.5, sm: 2 },
                '&:hover': { bgcolor: 'background.paper', boxShadow: (e) => e.customShadows.z20 },
                ...m,
              },
              ...b,
              children: [P, k],
            }),
            (null === S || void 0 === S ? void 0 : S.status) &&
              (0, ae.jsx)(ce, { isUpdateMaterial: S, setIsUpdateMaterial: I }),
            (0, ae.jsxs)(de.A, {
              open: A.open,
              onClose: A.onClose,
              arrow: 'right-top',
              sx: { width: 160 },
              children: [
                (0, ae.jsxs)(ee.A, {
                  onClick: () => {
                    A.onClose(), I({ status: !0, data: h });
                  },
                  children: [(0, ae.jsx)(_.A, { icon: 'solar:pen-bold' }), 'Edit'],
                }),
                (0, ae.jsx)(T.A, { sx: { borderStyle: 'dashed' } }),
                (0, ae.jsxs)(ee.A, {
                  onClick: () => {
                    A.onClose(), C.onTrue();
                  },
                  sx: { color: 'error.main' },
                  children: [(0, ae.jsx)(_.A, { icon: 'solar:trash-bin-trash-bold' }), 'Delete'],
                }),
              ],
            }),
            (0, ae.jsx)(re.T, {
              open: C.value,
              onClose: C.onFalse,
              title: 'Delete',
              content: `Are you sure want to delete '${null === h || void 0 === h ? void 0 : h.title}' ?`,
              action: (0, ae.jsx)(c.A, {
                variant: 'contained',
                color: 'error',
                onClick: () => {
                  const e = {
                    dispatch: y,
                    supportMaterialId: null === h || void 0 === h ? void 0 : h._id,
                  };
                  y((0, G.Ws)(e)), C.onFalse();
                },
                children: 'Delete',
              }),
            }),
          ],
        });
      }
      const pe = function (e) {
          var i;
          let { lab_model: l } = e;
          const t = (0, n.wA)(),
            { supportMaterialList: s } = (0, n.d4)((e) => ({
              supportMaterialList: e.supportMaterial.supportMaterial,
            })),
            r = l,
            [u, p] = (0, o.useState)([]),
            x = z
              .Ik()
              .shape({
                title: z.Yj().required('Title is required'),
                description: z.Yj(),
                video_url: z.Yj(),
              }),
            h = { title: '', description: '', video_url: '', lab_model: l },
            v = (0, L.mN)({ resolver: (0, q.t)(x), defaultValues: h }),
            {
              reset: m,
              handleSubmit: g,
              formState: { isSubmitting: b },
            } = v,
            j = () => {
              m(h), p([]);
            },
            f = g(async (e) => {
              const i = { state: { ...e, pdf_url: u }, dispatch: t, handleClear: j };
              t((0, G.jJ)(i));
            });
          return (
            (0, o.useEffect)(() => {
              const e = { page: 1, search: '', limit: 10, lab_model: r, dispatch: t };
              t((0, G.Q3)(e));
            }, [t, r]),
            (0, ae.jsxs)('div', {
              children: [
                (0, ae.jsx)(a.A, {
                  sx: { marginY: '1rem', fontWeight: '600' },
                  children: 'Support Material',
                }),
                (0, ae.jsx)(d.A, {
                  spacing: 2,
                  mb: 2,
                  children:
                    null === s || void 0 === s || null === (i = s.supportMaterials) || void 0 === i
                      ? void 0
                      : i.map((e) => (0, ae.jsx)(ue, { material: e }, e._id)),
                }),
                (0, ae.jsx)(Y.A, {
                  sx: { py: 1 },
                  children: (0, ae.jsx)(X.Ay, {
                    methods: v,
                    onSubmit: f,
                    children: (0, ae.jsx)(d.A, {
                      divider: (0, ae.jsx)(T.A, { flexItem: !0, sx: { borderStyle: 'dashed' } }),
                      spacing: 2.5,
                      children: (0, ae.jsxs)(d.A, {
                        alignItems: 'flex-end',
                        p: 2,
                        py: 3,
                        borderRadius: 2,
                        sx: { backgroundColor: '#f3f3f3bd' },
                        children: [
                          (0, ae.jsxs)(d.A, {
                            direction: 'row',
                            spacing: 3,
                            mb: 3,
                            lg: 3,
                            sx: { width: '100%' },
                            children: [
                              (0, ae.jsx)(X.o3, {
                                size: 'small',
                                name: 'title',
                                label: 'Title',
                                required: !0,
                                InputLabelProps: { shrink: !0 },
                              }),
                              (0, ae.jsx)(X.o3, {
                                name: 'video_url',
                                type: 'text',
                                placeholder: 'Youtube Video Id',
                                label: 'Youtube Video Id',
                                size: 'small',
                              }),
                            ],
                          }),
                          (0, ae.jsxs)(d.A, {
                            direction: 'row',
                            spacing: 3,
                            mb: 3,
                            width: '100%',
                            children: [
                              (0, ae.jsx)(X.o3, {
                                size: 'small',
                                name: 'description',
                                label: 'Description',
                                InputLabelProps: { shrink: !0 },
                                multiline: !0,
                                rows: 4,
                              }),
                              (0, ae.jsx)(d.A, {
                                sx: { width: '100%' },
                                children: (0, ae.jsx)(Z.h, {
                                  uploadUrl: '/stemxpert',
                                  setImagesPreview: (e) => {
                                    p(e);
                                  },
                                  imagesPreview: u,
                                  title: 'Upload Pdf',
                                  imageSize: 4,
                                }),
                              }),
                            ],
                          }),
                          (0, ae.jsx)(d.A, {
                            sx: {
                              display: 'flex',
                              direction: 'row',
                              alignItems: 'center',
                              justifyContent: 'end',
                              mt: 2,
                            },
                            spacing: 2,
                            children: (0, ae.jsx)(c.A, {
                              size: 'small',
                              variant: 'outlined',
                              color: 'success',
                              sx: { flexShrink: 0 },
                              type: 'submit',
                              loading: b,
                              children: 'Add Support Material',
                            }),
                          }),
                        ],
                      }),
                    }),
                  }),
                }),
              ],
            })
          );
        },
        xe = {
          description: '',
          curriculum_data: '',
          name: '',
          base_price: '',
          price: '',
          offer_price: '',
          equipment_list: [{ name: '', description: '' }],
        };
      function he(e) {
        var i, l, t;
        let { open: s, setOpen: r, isUpdate: u, setOpenLabModelId: p } = e;
        const x = (0, F.A)(),
          h = (0, U.A)(x.breakpoints.down('md')),
          v = (0, n.wA)(),
          [m, g] = (0, o.useState)([]),
          b = z.Ik().shape({
            description: z.Yj(),
            priority: z.ai(),
            base_price: z
              .ai()
              .required('Base Price is required')
              .test(
                'is-less-than-or-equal-to-price',
                'Base Price must be less than or equal to Price',
                (e, i) => {
                  const { price: l } = i.parent;
                  return e <= l;
                }
              ),
            price: z
              .ai()
              .required('Price is required')
              .test(
                'is-greater-than-or-equal-to-base-price',
                'Price must be greater than or equal to Base Price',
                (e, i) => {
                  const { base_price: l } = i.parent;
                  return e >= l;
                }
              ),
            offer_price: z
              .ai()
              .required('Offer Price is required')
              .test(
                'is-between-base-price-and-price',
                'Offer Price must be between Base Price and Price',
                (e, i) => {
                  const { base_price: l, price: t } = i.parent;
                  return e >= l && e <= t;
                }
              ),
            curriculum_data: z.Yj(),
            title: z.Yj().nullable().required('Title is required'),
            lab_cost: z.Yj().nullable().required('Lab Cost is required'),
            equipment_list: z.YO().of(z.Ik({ name: z.Yj(), description: z.Yj() })),
          }),
          f = () => {
            r(!1), p({}), oe();
          },
          { loading: y, error: w } = (0, n.d4)((e) => ({
            loading: e.country.loading,
            error: e.country.error,
          })),
          C = (0, o.useMemo)(() => {
            var e, i, l;
            return {
              label: `${null === u || void 0 === u || null === (e = u.default_session) || void 0 === e ? void 0 : e.title} (${null === u || void 0 === u || null === (i = u.default_session) || void 0 === i ? void 0 : i.count})`,
              value:
                null === u || void 0 === u || null === (l = u.default_session) || void 0 === l
                  ? void 0
                  : l._id,
            };
          }, [u]),
          [S, I] = (0, o.useState)(C || ''),
          k = (0, L.mN)({ resolver: (0, q.t)(b), defaultValues: xe }),
          {
            reset: P,
            control: M,
            handleSubmit: G,
            formState: { isSubmitting: Z, errors: ee },
            trigger: ie,
          } = k,
          {
            fields: le,
            append: te,
            remove: se,
          } = (0, L.jz)({ control: M, name: 'equipment_list' }),
          oe = () => {
            P(xe);
          };
        (0, o.useEffect)(() => {
          null !== u && void 0 !== u && u._id
            ? P({
                description: null === u || void 0 === u ? void 0 : u.description,
                curriculum_data: null === u || void 0 === u ? void 0 : u.curriculum_data,
                lab_cost: null === u || void 0 === u ? void 0 : u.lab_cost,
                base_price: null === u || void 0 === u ? void 0 : u.base_price,
                price: null === u || void 0 === u ? void 0 : u.price,
                offer_price: null === u || void 0 === u ? void 0 : u.offer_price,
                title: null === u || void 0 === u ? void 0 : u.title,
                priority: null === u || void 0 === u ? void 0 : u.priority,
                equipment_list: null === u || void 0 === u ? void 0 : u.equipment_list,
              })
            : P(xe);
        }, [P, u]),
          (0, o.useEffect)(() => {
            g((null === u || void 0 === u ? void 0 : u.images) || []);
          }, [null === u || void 0 === u ? void 0 : u.images]),
          (0, o.useEffect)(() => {
            var e, i, l;
            null !== u &&
              void 0 !== u &&
              u._id &&
              I({
                label: `${null === u || void 0 === u || null === (e = u.default_session) || void 0 === e ? void 0 : e.title} (${null === u || void 0 === u || null === (i = u.default_session) || void 0 === i ? void 0 : i.count})`,
                value:
                  null === u || void 0 === u || null === (l = u.default_session) || void 0 === l
                    ? void 0
                    : l._id,
              });
          }, [u]),
          console.log('errors:', ee),
          (0, o.useEffect)(() => {
            ee.equipment_list &&
              v((0, Q.P)({ type: 'error', message: 'Equipment Name is required' }));
          }, [v, ee]);
        const { sessionList: ne } = (0, n.d4)((e) => ({ sessionList: e.session.sessions })),
          [re, de] = (0, o.useState)(''),
          ce = (e) => {
            de(e.target.value);
          },
          ue = [
            ...((null === ne || void 0 === ne ? void 0 : ne.sessions) || []).map((e) => ({
              label: `${null === e || void 0 === e ? void 0 : e.title} (${null === e || void 0 === e ? void 0 : e.count})`,
              value: null === e || void 0 === e ? void 0 : e._id,
            })),
          ];
        return (
          (0, o.useEffect)(() => {
            const e = { page: 1, search: re, limit: 10, dispatch: v };
            v((0, H.Dq)(e));
          }, [v, re]),
          (0, ae.jsx)('div', {
            children: (0, ae.jsxs)(B.A, {
              fullScreen: h,
              open: s,
              'aria-labelledby': 'responsive-dialog-title',
              className: 'width-full-modal',
              children: [
                (0, ae.jsx)(R.A, {
                  id: 'responsive-dialog-title',
                  sx: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
                  children:
                    null !== u && void 0 !== u && u._id ? 'Update Lab Model' : 'Create Lab Model',
                }),
                (0, ae.jsxs)(E.A, {
                  sx: { minWidth: '450px', pb: null !== u && void 0 !== u && u._id ? 5 : 0 },
                  children: [
                    (0, ae.jsx)(K.A, {
                      methods: k,
                      onSubmit: G((e, i) =>
                        (async (e, i) => {
                          null === i || void 0 === i || i.preventDefault();
                          const l = {
                            state: {
                              ...e,
                              images: m,
                              default_session: null === S || void 0 === S ? void 0 : S.value,
                            },
                            dispatch: v,
                            handleClose: f,
                          };
                          if (null !== u && void 0 !== u && u._id) {
                            const i = {
                              state: {
                                ...e,
                                images: m,
                                default_session: null === S || void 0 === S ? void 0 : S.value,
                              },
                              labModelId: null === u || void 0 === u ? void 0 : u._id,
                              dispatch: v,
                              handleClose: f,
                            };
                            v((0, A.UY)(i));
                          } else v((0, A.$H)(l));
                        })(e, i)
                      ),
                      children: (0, ae.jsxs)(d.A, {
                        direction: 'column',
                        children: [
                          w.message &&
                            (0, ae.jsx)(d.A, {
                              sx: { width: '100%', marginBottom: '15px' },
                              spacing: 2,
                              children: (0, ae.jsx)(O.A, {
                                severity: 'error',
                                children: null === w || void 0 === w ? void 0 : w.message,
                              }),
                            }),
                          (null === u || void 0 === u ? void 0 : u._id) &&
                            (0, ae.jsxs)(d.A, {
                              spacing: 2,
                              display: 'flex',
                              alignItems: 'center',
                              flexDirection: 'row',
                              position: 'absolute',
                              top: 20,
                              right: 30,
                              children: [
                                (0, ae.jsx)(c.A, { autoFocus: !0, onClick: f, children: 'Close' }),
                                (0, ae.jsx)(D.A, {
                                  sx: {
                                    backgroundColor: W.colors.green,
                                    color: 'white',
                                    padding: '5px 20px',
                                  },
                                  size: 'small',
                                  type: 'submit',
                                  variant: 'contained',
                                  color: 'info',
                                  loading: y || Z,
                                  autoFocus: !0,
                                  children: 'Save Changes',
                                }),
                              ],
                            }),
                          (0, ae.jsxs)(Y.A, {
                            sx: { overflowY: 'auto', height: '500px', pt: 1 },
                            children: [
                              (0, ae.jsxs)(d.A, {
                                sx: {
                                  display: 'flex',
                                  flexDirection: 'row',
                                  mb: 2,
                                  justifyContent: 'space-between',
                                },
                                children: [
                                  (0, ae.jsxs)(d.A, {
                                    spacing: 2,
                                    direction: 'column',
                                    width: '100%',
                                    children: [
                                      (0, ae.jsx)(X.o3, {
                                        required: !0,
                                        size: 'small',
                                        name: 'title',
                                        label: 'Title',
                                        InputLabelProps: { shrink: !0 },
                                      }),
                                      (0, ae.jsx)(X.o3, {
                                        size: 'small',
                                        name: 'priority',
                                        label: 'Priority',
                                        type: 'number',
                                        InputLabelProps: { shrink: !0 },
                                      }),
                                      (0, ae.jsx)(X.o3, {
                                        required: !0,
                                        size: 'small',
                                        name: 'lab_cost',
                                        label: 'Lab Cost',
                                        InputLabelProps: { shrink: !0 },
                                      }),
                                      (0, ae.jsx)(d.A, {
                                        spacing: 1.5,
                                        children: (0, ae.jsx)($.A, {
                                          id: 'session-select-demo',
                                          sx: { width: '100%' },
                                          options: ue,
                                          autoHighlight: !0,
                                          getOptionLabel: (e) => e.label,
                                          onChange: (e, i) => {
                                            I(i || '');
                                          },
                                          isOptionEqualToValue: (e, i) => e.value === i.value,
                                          defaultValue:
                                            null !== S && void 0 !== S && S.value
                                              ? S
                                              : { label: 'select default session...', value: '' },
                                          renderOption: (e, i) =>
                                            (0, ae.jsx)(Y.A, {
                                              component: 'li',
                                              sx: { '& > img': { mr: 2, flexShrink: 0 } },
                                              ...e,
                                              children: i.label,
                                            }),
                                          renderInput: (e) =>
                                            (0, ae.jsx)(N.A, {
                                              ...e,
                                              label: 'Default Session',
                                              size: 'small',
                                              onChange: ce,
                                              inputProps: {
                                                ...e.inputProps,
                                                autoComplete: 'new-password',
                                              },
                                            }),
                                        }),
                                      }),
                                    ],
                                  }),
                                  (0, ae.jsxs)(d.A, {
                                    spacing: 2,
                                    direction: 'column',
                                    width: '100%',
                                    sx: { px: 4 },
                                    children: [
                                      (0, ae.jsx)(a.A, {
                                        variant: 'subtitle2',
                                        sx: { mb: 0, pb: 0 },
                                        children: 'Images',
                                      }),
                                      (0, ae.jsx)(J.D, {
                                        uploadUrl: 'stemxpert',
                                        setImagesPreview: g,
                                        imagesPreview: m,
                                        title: 'Upload Image',
                                        isMultiple: !0,
                                        imageSize: 4,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, ae.jsxs)(d.A, {
                                direction: { xs: 'column', md: 'row' },
                                spacing: 2,
                                sx: { width: 1, mt: 2, mb: 2 },
                                children: [
                                  (0, ae.jsx)(X.o3, {
                                    size: 'small',
                                    name: 'base_price',
                                    type: 'Number',
                                    label: 'Country Partner Base Price',
                                    InputLabelProps: { shrink: !0 },
                                    sx: { width: '30%' },
                                    error: !!ee.base_price,
                                    helperText:
                                      null === (i = ee.base_price) || void 0 === i
                                        ? void 0
                                        : i.message,
                                  }),
                                  (0, ae.jsx)(X.o3, {
                                    size: 'small',
                                    name: 'price',
                                    label: 'MRP for User',
                                    type: 'Number',
                                    InputLabelProps: { shrink: !0 },
                                    sx: { width: '30%' },
                                    error: !!ee.price,
                                    helperText:
                                      null === (l = ee.price) || void 0 === l ? void 0 : l.message,
                                  }),
                                  (0, ae.jsx)(X.o3, {
                                    size: 'small',
                                    name: 'offer_price',
                                    label: 'Offer Price for User',
                                    type: 'Number',
                                    InputLabelProps: { shrink: !0 },
                                    sx: { width: '30%' },
                                    error: !!ee.offer_price,
                                    helperText:
                                      null === (t = ee.offer_price) || void 0 === t
                                        ? void 0
                                        : t.message,
                                  }),
                                ],
                              }),
                              (0, ae.jsxs)(d.A, {
                                spacing: 1.5,
                                mb: 2,
                                children: [
                                  (0, ae.jsx)(a.A, { variant: 'subtitle2', children: 'Content' }),
                                  (0, ae.jsx)(X.CX, { simple: !0, name: 'description' }),
                                ],
                              }),
                              (0, ae.jsxs)(d.A, {
                                spacing: 1.5,
                                children: [
                                  (0, ae.jsx)(a.A, {
                                    variant: 'subtitle2',
                                    children: 'Curriculum',
                                  }),
                                  (0, ae.jsx)(X.CX, { simple: !0, name: 'curriculum_data' }),
                                ],
                              }),
                              (0, ae.jsx)(a.A, {
                                sx: { marginY: '1rem', fontWeight: '600' },
                                children: 'Equipment Details',
                              }),
                              (0, ae.jsxs)(Y.A, {
                                sx: { py: 1 },
                                children: [
                                  (0, ae.jsx)(d.A, {
                                    divider: (0, ae.jsx)(T.A, {
                                      flexItem: !0,
                                      sx: { borderStyle: 'dashed' },
                                    }),
                                    spacing: 2.5,
                                    children:
                                      (null === le || void 0 === le ? void 0 : le.length) >= 1 &&
                                      (null === le || void 0 === le
                                        ? void 0
                                        : le.map((e, i) => {
                                            var l, t, s, o, n;
                                            return (0, ae.jsx)(
                                              d.A,
                                              {
                                                alignItems: 'flex-end',
                                                p: 0,
                                                children: (0, ae.jsxs)(d.A, {
                                                  direction: { xs: 'column', md: 'row' },
                                                  spacing: 2,
                                                  sx: { width: 1 },
                                                  children: [
                                                    (0, ae.jsx)(X.o3, {
                                                      size: 'small',
                                                      name: `equipment_list[${i}].name`,
                                                      label: 'Name',
                                                      InputLabelProps: { shrink: !0 },
                                                      sx: { width: '35%' },
                                                      error: !(
                                                        null === ee ||
                                                        void 0 === ee ||
                                                        null === (l = ee.equipment_list) ||
                                                        void 0 === l ||
                                                        null === (t = l[i]) ||
                                                        void 0 === t ||
                                                        !t.name
                                                      ),
                                                      helperText:
                                                        null === ee ||
                                                        void 0 === ee ||
                                                        null === (s = ee.equipment_list) ||
                                                        void 0 === s ||
                                                        null === (o = s[i]) ||
                                                        void 0 === o ||
                                                        null === (n = o.name) ||
                                                        void 0 === n
                                                          ? void 0
                                                          : n.message,
                                                    }),
                                                    (0, ae.jsx)(X.o3, {
                                                      size: 'small',
                                                      name: `equipment_list[${i}].description`,
                                                      label: 'Description',
                                                      InputLabelProps: { shrink: !0 },
                                                      sx: { width: '35%' },
                                                    }),
                                                    (0, ae.jsx)(j.A, {
                                                      size: 'small',
                                                      color: 'error',
                                                      onClick: () =>
                                                        ((e) => {
                                                          se(e), ie('equipment_list');
                                                        })(i),
                                                      children: (0, ae.jsx)(_.A, {
                                                        icon: 'solar:trash-bin-trash-bold',
                                                      }),
                                                    }),
                                                  ],
                                                }),
                                              },
                                              e.id
                                            );
                                          })),
                                  }),
                                  (0, ae.jsx)(T.A, { sx: { my: 3, borderStyle: 'dashed' } }),
                                  (0, ae.jsx)(d.A, {
                                    spacing: 3,
                                    direction: { xs: 'column', md: 'row' },
                                    alignItems: { xs: 'flex-end', md: 'center' },
                                    children: (0, ae.jsx)(c.A, {
                                      size: 'small',
                                      color: 'primary',
                                      startIcon: (0, ae.jsx)(_.A, { icon: 'mingcute:add-line' }),
                                      onClick: () => {
                                        te({ name: '', description: '' });
                                      },
                                      sx: { flexShrink: 0 },
                                      children: 'Add Equipment',
                                    }),
                                  }),
                                ],
                              }),
                              (0, ae.jsx)(T.A, { sx: { py: 2 } }),
                            ],
                          }),
                          !(null !== u && void 0 !== u && u._id) &&
                            (0, ae.jsxs)(V.A, {
                              sx: { mt: 2 },
                              children: [
                                (0, ae.jsx)(c.A, { autoFocus: !0, onClick: f, children: 'Cancel' }),
                                (0, ae.jsx)(D.A, {
                                  sx: {
                                    backgroundColor: W.colors.green,
                                    color: 'white',
                                    padding: '5px 20px',
                                  },
                                  size: 'small',
                                  type: 'submit',
                                  variant: 'contained',
                                  color: 'info',
                                  loading: y || Z,
                                  autoFocus: !0,
                                  children:
                                    null !== u && void 0 !== u && u._id ? 'Update ' : 'Create ',
                                }),
                              ],
                            }),
                        ],
                      }),
                    }),
                    (null === u || void 0 === u ? void 0 : u._id) &&
                      (0, ae.jsx)(pe, { lab_model: null === u || void 0 === u ? void 0 : u._id }),
                  ],
                }),
              ],
            }),
          })
        );
      }
      const ve = [
        { _id: 'no', label: 'No', alignRight: !1 },
        { _id: 'title', label: 'Title', alignRight: !1 },
        { _id: 'lab_cost', label: 'Cost', alignRight: !1 },
        { _id: 'base_price', label: 'Base Price', alignRight: !1 },
        { _id: 'price', label: 'Price', alignRight: !1 },
        { _id: 'added_on', label: 'Added On', alignRight: !1 },
        { _id: '', label: 'Action', alignRight: !0 },
      ];
      function me() {
        var e, i;
        const l = (0, n.wA)(),
          t = (0, I.K2)({ defaultOrderBy: 'createdAt', defaultRowsPerPage: 10 }),
          {
            loading: z,
            labModelList: q,
            ExcelData: L,
          } = (0, n.d4)((e) => ({
            loading: e.labModel.loading,
            labModelList: e.labModel.labModel,
            schoolList: e.school.school,
            ExcelData: e.excel.ExcelData,
          })),
          [D, T] = (0, o.useState)({ tab: 0, label: 'courses' }),
          [F, U] = (0, o.useState)({}),
          [B, R] = (0, o.useState)(!1),
          [E, O] = (0, o.useState)(!1),
          [Y, $] = (0, o.useState)('asc'),
          [N, V] = (0, o.useState)(''),
          [W, H] = (0, o.useState)([]),
          [K, X] = (0, o.useState)(''),
          [J, Q] = (0, o.useState)(0),
          [G, Z] = (0, o.useState)(''),
          ee = null === q || void 0 === q ? void 0 : q.total,
          ie = 'admin-labModel',
          { isCreateAllowed: le, isUpdateAllowed: te } = (0, C.J)('LAB_MODEL'),
          se = sessionStorage.getItem(`rowsPerPage_${ie}`);
        (0, o.useEffect)(() => {
          const e = { page: J + 1, search: K || '', dispatch: l, limit: se || t.rowsPerPage };
          l((0, A.mf)(e));
        }, [l, J, G, K, se, t.rowsPerPage]);
        const oe = () => {
          O(!1);
        };
        console.log(G);
        const ne = J > 0 ? Math.max(0, (1 + J) * G - ee) : 0;
        (0, o.useEffect)(() => {
          const e = {
            module_type: 'lab_model',
            sort: '',
            date: '',
            search: K || '',
            partner: '',
            partner_type: '',
            lab_model: '',
            status: '',
            type: '',
            dispatch: l,
          };
          l((0, S.yC)(e));
        }, [l, K]);
        const re = (0, y.map)(null === L || void 0 === L ? void 0 : L.labModels, (e, i) => {
          var l;
          return (
            console.log('Mapped item:', e),
            {
              ...e,
              sl: i,
              title: e.title,
              description: null === e || void 0 === e ? void 0 : e.description,
              lab_cost: e.lab_cost,
              equipment_list:
                null === (l = e.equipment_list) || void 0 === l ? void 0 : l.map((e) => e.name),
            }
          );
        });
        return (0, ae.jsxs)(ae.Fragment, {
          children: [
            (0, ae.jsx)(f.t, { title: 'Lab-model' }),
            B && (0, ae.jsx)(he, { setOpen: R, open: B, isUpdate: F, setOpenLabModelId: U }),
            (0, ae.jsx)(M.A, {
              onConfirmClick: () => {
                const e = {
                  dispatch: l,
                  labModelId: null === F || void 0 === F ? void 0 : F._id,
                  handleCloseDeleteDialog: oe,
                };
                l((0, A.wI)(e));
              },
              setOpen: O,
              open: E,
              item: [F.title],
              title: 'Lab Model',
            }),
            (0, ae.jsxs)(d.A, {
              direction: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 5,
              children: [
                (0, ae.jsx)(a.A, {
                  variant: 'h4',
                  gutterBottom: !0,
                  sx: { marginBottom: '0px' },
                  children: 'Lab Model',
                }),
                (0, ae.jsxs)(d.A, {
                  flexDirection: 'row',
                  spacing: 2,
                  alignItems: 'center',
                  children: [
                    L &&
                      (null === L || void 0 === L ? void 0 : L.labModels) &&
                      (null === L || void 0 === L || null === (e = L.labModels) || void 0 === e
                        ? void 0
                        : e.length) > 0 &&
                      (0, ae.jsx)(c.A, {
                        sx: {
                          borderRadius: '8px',
                          padding: '6px 16px',
                          fontSize: '14px',
                          backgroundColor: '#fda92d',
                          ':hover': { backgroundColor: '#B66816' },
                        },
                        children: (0, ae.jsxs)(w.CSVLink, {
                          data: re,
                          headers: [
                            { label: 'sl', key: 'sl' },
                            { label: 'Title', key: 'title' },
                            { label: 'Description', key: 'description' },
                            { label: 'Lab Cost', key: 'lab_cost' },
                            { label: 'Equipment List', key: 'equipment_list' },
                          ],
                          filename: 'Lab Model-List.csv',
                          style: {
                            textDecoration: 'none',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                          },
                          children: [
                            (0, ae.jsx)(r.A, { sx: { marginRight: '5px' } }),
                            ' Download (',
                            null === L || void 0 === L ? void 0 : L.labModels.length,
                            ')',
                          ],
                        }),
                      }),
                    le &&
                      (0, ae.jsx)(c.A, {
                        onClick: () => R(!0),
                        variant: 'contained',
                        startIcon: (0, ae.jsx)(_.A, { icon: 'eva:plus-fill' }),
                        type: 'button',
                        children: 'New Lab Model',
                      }),
                  ],
                }),
              ],
            }),
            (0, ae.jsxs)(u.A, {
              sx: { padding: 2 },
              children: [
                (0, ae.jsx)(d.A, {
                  direction: 'row',
                  alignItems: 'start',
                  justifyContent: 'space-between',
                  display: 'flex',
                  children: (0, ae.jsx)(P.A, {
                    numSelected: W.length,
                    filterName: K,
                    onFilterName: (e) => {
                      Q(0), X(e.target.value);
                    },
                    setType: T,
                    type: D,
                    heading: {
                      title: 'Lab Model list',
                      subTitle: `Total ${null === q || void 0 === q ? void 0 : q.total} Lab Model`,
                    },
                    children: '',
                  }),
                }),
                (0, ae.jsx)(p.A, {
                  sx: { minWidth: 800 },
                  children: (0, ae.jsxs)(x.A, {
                    children: [
                      z &&
                        (0, ae.jsx)(h.A, {
                          children: (0, ae.jsx)(v.A, {
                            children: (0, ae.jsx)(m.A, {
                              align: 'center',
                              colSpan: 12,
                              sx: { py: 3 },
                              children: (0, ae.jsx)(g.A, {
                                sx: { textAlign: 'center' },
                                children: (0, ae.jsx)(b.A, { color: 'warning' }),
                              }),
                            }),
                          }),
                        }),
                      (null === q || void 0 === q ? void 0 : q.labModels) <= 0
                        ? (0, ae.jsx)(h.A, {
                            children: (0, ae.jsx)(v.A, {
                              children: (0, ae.jsx)(m.A, {
                                align: 'center',
                                colSpan: 12,
                                sx: { py: 3 },
                                children: (0, ae.jsxs)(g.A, {
                                  sx: { textAlign: 'center' },
                                  children: [
                                    (0, ae.jsx)(a.A, {
                                      variant: 'h6',
                                      paragraph: !0,
                                      children: 'No Lab Model yet!',
                                    }),
                                    (0, ae.jsxs)(a.A, {
                                      variant: 'body2',
                                      children: [
                                        'No results found \xa0',
                                        (0, ae.jsx)('br', {}),
                                        ' Try checking for typos or using complete words.',
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                            }),
                          })
                        : (0, ae.jsxs)(ae.Fragment, {
                            children: [
                              (0, ae.jsx)(k.A, {
                                order: Y,
                                orderBy: N,
                                headLabel: ve,
                                rowCount: ee,
                                onRequestSort: (e, i) => {
                                  $(N === i && 'asc' === Y ? 'desc' : 'asc'), V(i);
                                },
                                numSelected: W.length,
                                onSelectAllClick: (e) => {
                                  if (e.target.checked) {
                                    var i;
                                    const e =
                                      null === q ||
                                      void 0 === q ||
                                      null === (i = q.list) ||
                                      void 0 === i
                                        ? void 0
                                        : i.map((e) => e._id);
                                    H(e);
                                  } else H([]);
                                },
                              }),
                              (0, ae.jsxs)(h.A, {
                                children: [
                                  null === q ||
                                  void 0 === q ||
                                  null === (i = q.labModels) ||
                                  void 0 === i
                                    ? void 0
                                    : i.map((e, i) => {
                                        const {
                                            _id: l,
                                            lab_cost: t,
                                            title: o,
                                            createdAt: n,
                                            offer_price: r,
                                            price: c,
                                            base_price: u,
                                          } = e,
                                          p = -1 !== W.indexOf(l);
                                        return (0, ae.jsxs)(
                                          v.A,
                                          {
                                            hover: !0,
                                            tabIndex: -1,
                                            role: 'checkbox',
                                            selected: p,
                                            children: [
                                              (0, ae.jsx)(m.A, {
                                                variant: 'caption',
                                                align: 'left',
                                                children: i + 1,
                                              }),
                                              (0, ae.jsx)(m.A, { align: 'left', children: o }),
                                              (0, ae.jsx)(m.A, {
                                                variant: 'caption',
                                                align: 'left',
                                                children: t ? `\u20b9${t}` : '\u20b90',
                                              }),
                                              (0, ae.jsxs)(m.A, {
                                                variant: 'caption',
                                                align: 'left',
                                                children: ['\u20b9', u],
                                              }),
                                              (0, ae.jsx)(m.A, {
                                                align: 'left',
                                                children: (0, ae.jsxs)(d.A, {
                                                  direction: 'row',
                                                  alignItems: 'center',
                                                  spacing: 1,
                                                  children: [
                                                    r > 0 &&
                                                      (0, ae.jsxs)(a.A, {
                                                        variant: 'caption',
                                                        sx: {
                                                          color: 'text.secondary',
                                                          textDecoration: 'line-through',
                                                        },
                                                        children: ['\u20b9', c],
                                                      }),
                                                    (0, ae.jsxs)(a.A, {
                                                      variant: 'caption',
                                                      sx: {
                                                        color: 'text.primary',
                                                        fontWeight: 'bold',
                                                      },
                                                      children: ['\u20b9', r > 0 ? r : c],
                                                    }),
                                                  ],
                                                }),
                                              }),
                                              (0, ae.jsx)(m.A, {
                                                align: 'left',
                                                children: s()(n).format('ll'),
                                              }),
                                              (0, ae.jsx)(m.A, {
                                                align: 'right',
                                                children: (0, ae.jsx)(d.A, {
                                                  direction: 'row',
                                                  alignItems: 'center',
                                                  justifyContent: 'end',
                                                  children: (0, ae.jsx)(j.A, {
                                                    size: 'large',
                                                    color: 'inherit',
                                                    disabled: !te,
                                                    onClick: () =>
                                                      ((e) => {
                                                        e && (U(e), R(!0));
                                                      })(e),
                                                    children: (0, ae.jsx)(_.A, {
                                                      icon: 'eva:edit-fill',
                                                    }),
                                                  }),
                                                }),
                                              }),
                                            ],
                                          },
                                          l
                                        );
                                      }),
                                  ne > 0 &&
                                    (0, ae.jsx)(v.A, {
                                      style: { height: 53 * ne },
                                      children: (0, ae.jsx)(m.A, { colSpan: 6 }),
                                    }),
                                ],
                              }),
                            ],
                          }),
                    ],
                  }),
                }),
                (0, ae.jsx)(I.We, {
                  rowsPerPageOptions: [1, 5, 10, 25],
                  count: ee,
                  page: J,
                  onPageChange: (e, i) => {
                    Q(i);
                  },
                  onRowsPerPageChange: (e) => {
                    Q(0), Z(parseInt(e.target.value, 10));
                  },
                  identifier: ie,
                }),
              ],
            }),
          ],
        });
      }
    },
    50402: (e, i, l) => {
      l.d(i, { A: () => c });
      l(65043);
      var t = l(38246),
        s = l(83462),
        o = l(4219),
        n = l(35316),
        r = l(29347),
        d = l(49633),
        a = l(70579);
      function c(e) {
        let {
          open: i,
          setOpen: l,
          onClose: c,
          content: u,
          onConfirmClick: p,
          title: x,
          loading: h,
        } = e;
        return (0, a.jsxs)(s.A, {
          open: i,
          onClose: c,
          'aria-labelledby': 'confirm-dialog-title',
          maxWidth: 'sm',
          fullWidth: !0,
          children: [
            (0, a.jsx)(o.A, { id: 'confirm-dialog-title', children: x || 'Confirm Action' }),
            (0, a.jsx)(n.A, { children: u || 'Are you sure you want to proceed' }),
            (0, a.jsxs)(r.A, {
              children: [
                (0, a.jsx)(d.A, { onClick: c, children: 'Cancel' }),
                (0, a.jsx)(t.A, {
                  loading: h,
                  onClick: p,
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
    89665: (e, i, l) => {
      l.d(i, { A: () => u });
      var t = l(84882),
        s = l(68738),
        o = l(39652),
        n = l(1273),
        r = l(58093),
        d = l(96446),
        a = l(70579);
      const c = {
        border: 0,
        margin: -1,
        padding: 0,
        width: '1px',
        height: '1px',
        overflow: 'hidden',
        position: 'absolute',
        whiteSpace: 'nowrap',
        clip: 'rect(0 0 0 0)',
      };
      function u(e) {
        let {
          order: i,
          orderBy: l,
          rowCount: u,
          headLabel: p,
          numSelected: x,
          onRequestSort: h,
          onSelectAllClick: v,
          isCheckBox: m,
        } = e;
        const g = () => {
          console.warn('sort off');
        };
        return (0, a.jsx)(t.A, {
          children: (0, a.jsxs)(s.A, {
            children: [
              m &&
                (0, a.jsx)(o.A, {
                  padding: 'checkbox',
                  children: (0, a.jsx)(n.A, {
                    indeterminate: x > 0 && x < u,
                    checked: u > 0 && x === u,
                    onChange: v,
                  }),
                }),
              p.map((e) => {
                return (0, a.jsx)(
                  o.A,
                  {
                    align: e.alignRight ? 'right' : 'left',
                    sortDirection: l === e._id && i,
                    children: (0, a.jsxs)(r.A, {
                      hideSortIcon: !0,
                      active: l === e._id,
                      direction: l === e._id ? i : 'asc',
                      onClick:
                        null !== e && void 0 !== e && e.isSortOff
                          ? g
                          : ((t = e._id),
                            (e) => {
                              h(e, t);
                            }),
                      children: [
                        e.label,
                        l === e._id
                          ? (0, a.jsx)(d.A, {
                              sx: { ...c },
                              children: 'desc' === i ? 'sorted descending' : 'sorted ascending',
                            })
                          : null,
                      ],
                    }),
                  },
                  e._id
                );
                var t;
              }),
            ],
          }),
        });
      }
    },
    63404: (e, i, l) => {
      l.d(i, { A: () => A });
      l(65043);
      var t = l(34535),
        s = l(90310),
        o = l(55263),
        n = l(74050),
        r = l(29013),
        d = l(40360),
        a = l(96446),
        c = l(51787),
        u = l(94496),
        p = l(74600),
        x = l(77739),
        h = l(71716),
        v = l(62098),
        m = l(97352),
        g = l(77804),
        b = l(70579);
      const j = (0, t.Ay)(o.A)((e) => {
          let { theme: i } = e;
          return {
            height: 96,
            display: 'flex',
            justifyContent: 'space-between',
            padding: i.spacing(0, 1, 0, 3),
          };
        }),
        f = (0, t.Ay)(n.A)((e) => {
          let { theme: i } = e;
          return {
            width: window.innerWidth <= 414 ? 240 : 340,
            transition: i.transitions.create(['box-shadow', 'width'], {
              easing: i.transitions.easing.easeInOut,
              duration: i.transitions.duration.shorter,
            }),
            ...(window.innerWidth <= 414
              ? {}
              : { '&.Mui-focused': { width: 340, boxShadow: i.customShadows.z8 } }),
            '& fieldset': {
              borderWidth: '1px !important',
              borderColor: `${(0, s.X4)(i.palette.grey[500], 0.32)} !important`,
            },
          };
        });
      function A(e) {
        let {
          numSelected: i,
          onFilterName: l,
          setType: t,
          type: s,
          handleDelete: o,
          tabs: n,
          heading: A,
          children: _,
        } = e;
        const y = (0, v.A)('sm', 'xs');
        return (0, b.jsxs)(j, {
          sx: { ...(i > 0 && { color: 'primary.main', bgcolor: 'primary.lighter' }) },
          children: [
            n
              ? (0, b.jsx)(r.A, {
                  textColor: 'inherit',
                  indicatorColor: 'inherit',
                  value: null === s || void 0 === s ? void 0 : s.tab,
                  onChange: (e, i) => {
                    var l, s;
                    t({
                      tab: i,
                      label:
                        null === e ||
                        void 0 === e ||
                        null === (l = e.target) ||
                        void 0 === l ||
                        null === (s = l.innerText) ||
                        void 0 === s
                          ? void 0
                          : s.toLowerCase(),
                    });
                  },
                  'aria-label': 'icon position tabs example',
                  children:
                    null === n || void 0 === n
                      ? void 0
                      : n.map((e, i) =>
                          (0, b.jsx)(
                            d.A,
                            {
                              sx: {
                                borderBottom:
                                  (null === s || void 0 === s ? void 0 : s.tab) === e.tabId &&
                                  `1px solid ${m.colors.green}`,
                                color:
                                  (null === s || void 0 === s ? void 0 : s.tab) === e.tabId
                                    ? m.colors.green
                                    : m.colors.primary,
                              },
                              icon: e.icon,
                              iconPosition: 'start',
                              label: e.label,
                            },
                            i
                          )
                        ),
                })
              : (0, b.jsx)(a.A, {
                  children: y
                    ? (0, b.jsxs)(b.Fragment, {
                        children: [
                          (0, b.jsx)(f, {
                            size: 'small',
                            sx: { mr: 1, my: 1, width: 200 },
                            onChange: l,
                            placeholder: 'Search...',
                            startAdornment: (0, b.jsx)(c.A, {
                              position: 'start',
                              children: (0, b.jsx)(g.A, {
                                icon: 'eva:search-fill',
                                sx: { color: 'text.disabled', width: 20, height: 20 },
                              }),
                            }),
                          }),
                          (0, b.jsx)(u.A, {
                            component: 'div',
                            variant: 'caption',
                            children: null === A || void 0 === A ? void 0 : A.subTitle,
                          }),
                        ],
                      })
                    : (0, b.jsx)(b.Fragment, {}),
                }),
            i > 0
              ? (0, b.jsxs)(b.Fragment, {
                  children: [
                    (0, b.jsxs)(u.A, {
                      component: 'div',
                      variant: 'subtitle1',
                      children: [i, ' selected'],
                    }),
                    (0, b.jsx)(p.A, {
                      direction: 'row',
                      children: (0, b.jsx)(x.A, {
                        title: 'Delete',
                        children:
                          o &&
                          (0, b.jsxs)(p.A, {
                            direction: 'row',
                            alignItems: 'center',
                            children: [
                              (0, b.jsx)(h.A, {
                                onClick: o,
                                children: (0, b.jsx)(g.A, { icon: 'eva:trash-2-fill' }),
                              }),
                              (0, b.jsx)(u.A, {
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
              : (0, b.jsx)(p.A, {
                  children: y
                    ? ''
                    : (0, b.jsxs)(b.Fragment, {
                        children: [
                          (0, b.jsx)(f, {
                            size: 'small',
                            sx: { mr: 1, mt: 0 },
                            onChange: l,
                            placeholder: 'Search...',
                            startAdornment: (0, b.jsx)(c.A, {
                              position: 'start',
                              children: (0, b.jsx)(g.A, {
                                icon: 'eva:search-fill',
                                sx: { color: 'text.disabled', width: 20, height: 20 },
                              }),
                            }),
                          }),
                          (0, b.jsx)(u.A, {
                            sx: { padding: 1 },
                            component: 'div',
                            variant: 'caption',
                            children: null === A || void 0 === A ? void 0 : A.subTitle,
                          }),
                        ],
                      }),
                }),
            _,
          ],
        });
      }
    },
    9109: (e, i, l) => {
      var t = l(24994);
      i.A = void 0;
      var s = t(l(40039)),
        o = l(70579);
      i.A = (0, s.default)(
        (0, o.jsx)('path', {
          d: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2M9.5 14.67V9.33c0-.79.88-1.27 1.54-.84l4.15 2.67c.61.39.61 1.29 0 1.68l-4.15 2.67c-.66.43-1.54-.05-1.54-.84',
        }),
        'PlayCircleRounded'
      );
    },
    5201: (e, i, l) => {
      var t = l(24994);
      i.A = void 0;
      var s = t(l(40039)),
        o = l(70579);
      i.A = (0, s.default)(
        (0, o.jsx)('path', {
          d: 'M14.17 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V9.83c0-.53-.21-1.04-.59-1.41l-4.83-4.83c-.37-.38-.88-.59-1.41-.59M8 15h8c.55 0 1 .45 1 1s-.45 1-1 1H8c-.55 0-1-.45-1-1s.45-1 1-1m0-4h8c.55 0 1 .45 1 1s-.45 1-1 1H8c-.55 0-1-.45-1-1s.45-1 1-1m0-4h5c.55 0 1 .45 1 1s-.45 1-1 1H8c-.55 0-1-.45-1-1s.45-1 1-1',
        }),
        'TextSnippetRounded'
      );
    },
  },
]);
//# sourceMappingURL=1979.f9ee2161.chunk.js.map
