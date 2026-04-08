"use client";

// since we are using react hook, use state, the dynamic component must be client compo
// This is a client component as it uses useState and will handle form submission in the future

// You're importing a module that depends on `useState` into a React Server Component module.
// This API is only available in Client Components.
//  To fix, mark the file (or its parent) with the `"use client"` directive.

import { useState } from "react";
import { Input } from "./ui/input";
import { Loader2 } from "lucide-react";
import { Button } from "./ui/button";

const AddProductForm = ({ user }) => {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {};
  return (
    <>
      <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste product URL (Amazon, Walmart, etc.)"
            className="h-12 text-base"
            required
            disabled={loading}
          />
          <Button
            type="submit"
            disabled={loading}
            className="bg-orange-500 hover:bg-orange-600 h-10 sm:h-12 px-8"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adding...
              </>
            ) : (
              "Track Price"
            )}
          </Button>
        </div>
      </form>

      {/* if searching without logged in, it will trigger auth modal and ask to log in */}
      {/* Auth Modal */}
    </>
  );
};

export default AddProductForm;
