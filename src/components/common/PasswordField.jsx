import { useState } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlined from '@mui/icons-material/VisibilityOffOutlined';

/** TextField with a show / hide password toggle. Accepts every TextField prop. */
export default function PasswordField({ slotProps, ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      fullWidth
      type={visible ? 'text' : 'password'}
      {...props}
      slotProps={{
        ...slotProps,
        input: {
          ...slotProps?.input,
          endAdornment: (
            <InputAdornment position="end">
              <Tooltip title={visible ? 'Hide password' : 'Show password'}>
                <IconButton
                  edge="end"
                  aria-label={visible ? 'Hide password' : 'Show password'}
                  onClick={() => setVisible((v) => !v)}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  {visible ? <VisibilityOutlined /> : <VisibilityOffOutlined />}
                </IconButton>
              </Tooltip>
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
