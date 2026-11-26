import { Component } from 'react';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ErrorOutlineRounded from '@mui/icons-material/ErrorOutlineRounded';
import { EmptyState } from './misc';

/**
 * Catches render errors in a page so one broken component doesn't blank the whole app.
 * The sidebar and top bar keep working; the user can retry or navigate away.
 */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Send to your logging service here (Sentry, LogRocket, …)
    console.error('Page crashed:', error, info.componentStack);
  }

  componentDidUpdate(prev) {
    // Clear the error when the user navigates to another page
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null });
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <Card>
        <EmptyState
          icon={<ErrorOutlineRounded />}
          title="Something went wrong"
          description="This section failed to load. Try again, or go to another page."
          action={
            <>
              <Button variant="contained" onClick={() => this.setState({ error: null })}>
                Try again
              </Button>
              {import.meta.env.DEV && (
                <Typography variant="caption" color="error" component="pre" sx={{ mt: 3, whiteSpace: 'pre-wrap', textAlign: 'left' }}>
                  {String(this.state.error?.message ?? this.state.error)}
                </Typography>
              )}
            </>
          }
        />
      </Card>
    );
  }
}
